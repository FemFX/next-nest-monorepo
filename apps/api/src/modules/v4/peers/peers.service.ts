import {
	BadRequestException,
	ForbiddenException,
	Inject,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import {
	CreatePeerDto,
	MessageEntity,
	PeerEntity,
	PeerType,
	SendMessageDto,
} from '@repo/api-contracts';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { connect, createMany } from 'src/libs/prisma';
import type { EnhancedPrismaClient } from '../../../providers/prisma/prisma';
import { TelegramNotificationsService } from '../telegram-notifications/telegram-notifications.service';
import {
	getMapPeerEntity,
	mapMessageEntity,
	messageSelect,
	peerSelect,
} from './peers.mapper';

@Injectable()
export class PeersService {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	async getPeersForUser(userId: number): Promise<PeerEntity[]> {
		const map = getMapPeerEntity(userId);

		return this.prismaService.peer
			.findMany({
				where: {
					participants: {
						some: {
							userId,
						},
					},
				},
				select: peerSelect,
			})
			.then((peers) => peers.map(map));
	}

	async getPeer(userId: number, peerId: number): Promise<PeerEntity | null> {
		const resolvedPeerId = await this.resolvePeerId(peerId, userId);
		const map = getMapPeerEntity(userId);

		return this.prismaService.peer
			.findFirst({
				where: {
					id: resolvedPeerId,
				},
				select: peerSelect,
			})
			.then((peer) => (peer ? map(peer) : null));
	}

	async createPeer(userId: number, dto: CreatePeerDto): Promise<PeerEntity> {
		const map = getMapPeerEntity(userId);
		const { title, type, participantIds } = dto;

		const allParticipantIds = Array.from(new Set([...participantIds, userId]));

		return this.prismaService.$transaction(async (tx) => {
			if (type === PeerType.Self) {
				if (allParticipantIds.length !== 1) {
					throw new BadRequestException(
						'Self peer должен содержать только одного участника - создателя',
					);
				}
				const existingPeer = await tx.peer.findFirst({
					where: {
						type: PeerType.Self,
						participants: {
							every: {
								userId: {
									in: allParticipantIds,
								},
							},
						},
					},
					select: peerSelect,
				});

				if (existingPeer) {
					return map(existingPeer);
				}
			}

			if (type === PeerType.Direct) {
				if (allParticipantIds.length !== 2) {
					throw new BadRequestException(
						'Direct peer должен содержать ровно двух участников включая создателя',
					);
				}
				const existingPeer = await tx.peer.findFirst({
					where: {
						type: PeerType.Direct,
						participants: {
							every: {
								userId: {
									in: allParticipantIds,
								},
							},
						},
					},
					select: peerSelect,
				});

				if (existingPeer) {
					return map(existingPeer);
				}
			}

			return tx.peer
				.create({
					data: {
						title,
						type,
						participants: {
							create: allParticipantIds.map((id) => ({
								user: { connect: { id } },
							})),
						},
					},
					select: peerSelect,
				})
				.then(map);
		});
	}

	async getMessages(peerId: number, userId: number): Promise<MessageEntity[]> {
		const resolvedPeerId = await this.resolvePeerId(peerId, userId);

		return this.prismaService.message
			.findMany({
				where: { peerId: resolvedPeerId },
				select: messageSelect,
				orderBy: {
					createdAt: 'asc',
				},
			})
			.then((messages) => messages.map(mapMessageEntity));
	}

	async sendMessage(
		peerId: number,
		userId: number,
		{ attachments, ...dto }: SendMessageDto,
	): Promise<MessageEntity> {
		const resolvedPeerId = await this.resolvePeerId(peerId, userId);

		return this.prismaService.message
			.create({
				data: {
					text: dto.text,
					replyTo: connect(dto.replyToId),
					attachments: createMany(
						attachments?.map((attachment) => ({
							...attachment,
							entity: 'Message',
							ownerId: userId,
						})),
					),
					peer: {
						connect: {
							id: resolvedPeerId,
						},
					},
					sender: {
						connect: {
							id: userId,
						},
					},
				},
				select: messageSelect,
			})
			.then(mapMessageEntity);
	}
	async deleteMessage(peerId: number, messageId: number, userId: number) {
		const resolvedPeerId = await this.resolvePeerId(peerId, userId);
		return this.prismaService.message
			.delete({
				where: { peerId: resolvedPeerId, id: messageId, senderId: userId },
				select: messageSelect,
			})
			.then(mapMessageEntity);
	}

	async updateLastRead(peerId: number, userId: number, lastReadAt: Date) {
		const resolvedPeerId = await this.resolvePeerId(peerId, userId);

		const participant = await this.prismaService.peerParticipant.findUnique({
			where: { peerId_userId: { peerId: resolvedPeerId, userId } },
			select: { lastReadAt: true },
		});

		if (participant?.lastReadAt && lastReadAt <= participant.lastReadAt) {
			return;
		}

		await this.prismaService.peerParticipant.update({
			where: {
				peerId_userId: { peerId: resolvedPeerId, userId },
			},
			data: { lastReadAt },
		});
	}

	async resolvePeerId(peerId: number, userId: number) {
		if (peerId === userId) {
			return this.resolveSelfPeerId(userId);
		}
		if (peerId > 0) {
			return this.resolveDirectPeerId(peerId, userId);
		}

		return this.resolveGroupPeerId(-1 * peerId, userId);
	}

	private async resolveSelfPeerId(userId: number) {
		return this.prismaService.$transaction(async (tx) => {
			let peer = await tx.peer.findFirst({
				where: {
					type: 'Self',
					participants: {
						every: {
							userId,
						},
					},
				},
				select: {
					id: true,
				},
			});
			if (!peer) {
				peer = await tx.peer.create({
					data: {
						title: '%self%',
						type: 'Self',
						participants: {
							create: [
								{
									user: {
										connect: {
											id: userId,
										},
									},
								},
							],
						},
					},
					select: {
						id: true,
					},
				});
			}

			return peer.id;
		});
	}

	private async resolveDirectPeerId(peerId: number, userId: number) {
		const allParticipantIds = [peerId, userId];

		return this.prismaService.$transaction(async (tx) => {
			let peer = await tx.peer.findFirst({
				where: {
					type: PeerType.Direct,
					participants: {
						every: {
							userId: {
								in: allParticipantIds,
							},
						},
					},
				},
				select: {
					id: true,
				},
			});
			if (!peer) {
				peer = await tx.peer.create({
					data: {
						title: '%user%',
						type: 'Direct',
						participants: {
							create: allParticipantIds.map((id) => ({
								user: { connect: { id } },
							})),
						},
					},
					select: {
						id: true,
					},
				});
			}

			return peer.id;
		});
	}

	private async resolveGroupPeerId(peerId: number, userId: number) {
		const peer = await this.prismaService.peer.findUnique({
			where: { id: peerId },
			select: {
				id: true,
				participants: {
					where: {
						userId,
					},
				},
			},
		});

		if (!peer) {
			throw new NotFoundException('Диалог (Peer) не найден');
		}

		if (!peer.participants.find((p) => p.userId === userId)) {
			throw new ForbiddenException('Нет доступа к данному диалогу');
		}

		return peer.id;
	}
	async getPeerParticipantUserIds(peerId: number): Promise<number[]> {
		const participants = await this.prismaService.peerParticipant.findMany({
			where: { peerId },
			select: { userId: true },
		});
		return participants.map((p) => p.userId);
	}
}

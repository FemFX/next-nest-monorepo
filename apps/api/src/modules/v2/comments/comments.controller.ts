import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CommentableEntity } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { createMany } from 'src/libs/prisma';
import { idParam, idType, t } from 'src/libs/typebox';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { commentableToEntityIdKeyMapper } from 'src/providers/prisma/mappers';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CommentEntity,
	CommentEntityProps,
	CreateCommentDto,
	RecursiveComment,
	RecursiveCommentEntity,
	UpdateCommentDto,
	commentInclude,
	mapComment,
	mapRecursiveCommentEntity,
} from './comments.models';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(RecursiveCommentEntity) },
			request: [
				{
					name: 'entityType',
					type: 'query',
					schema: t.Reference<CommentableEntity>('CommentableEntity'),
				},
				{ name: 'entityId', type: 'query', schema: idType() },
			],
		},
	})
	async getComments(entityType: CommentableEntity, entityId: number) {
		const comments = await this.prismaService.comment.findMany({
			where: {
				[commentableToEntityIdKeyMapper[entityType]]: entityId,
			},
			include: {
				...commentInclude,
				comments: {
					include: commentInclude,
					orderBy: [{ id: 'asc' }],
				},
			},
			orderBy: [{ isPinned: 'desc' }, { id: 'desc' }],
		});

		const rootComments: (CommentEntityProps & {
			comments: CommentEntityProps[];
		})[] = [];

		const commentsMap = new Map<
			number,
			CommentEntityProps & { comments: CommentEntityProps[] }
		>();

		for (const comment of comments) {
			if (comment.parentId === null) {
				rootComments.push(comment);
			} else {
				commentsMap.set(comment.id, comment);
			}
		}

		function toCommentNode({
			comments,
			...data
		}: CommentEntityProps & {
			comments: CommentEntityProps[];
		}): RecursiveComment {
			return {
				...data,
				comments: comments.map((comment) =>
					toCommentNode(
						commentsMap.get(comment.id) as CommentEntityProps & {
							comments: CommentEntityProps[];
						},
					),
				),
			};
		}

		return rootComments
			.sort((a, b) => {
				if (a.isPinned === b.isPinned) {
					return b.id - a.id;
				}
				return a.isPinned ? -1 : 1;
			})
			.map(toCommentNode)
			.map(mapRecursiveCommentEntity);
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'RecursiveCommentEntity',
				schema: RecursiveCommentEntity,
			},
			request: [idParam()],
		},
	})
	async getComment(id: number) {
		const { comments, ...data } =
			await this.prismaService.comment.findUniqueOrThrow({
				where: { id },
				include: {
					...commentInclude,
					comments: {
						include: {
							...commentInclude,
							comments: {
								include: commentInclude,
								orderBy: [{ id: 'asc' }],
							},
						},
						orderBy: [{ isPinned: 'desc' }, { id: 'desc' }],
					},
				},
			});

		if (comments.length === 0) {
			return mapRecursiveCommentEntity({ ...data, comments: [] });
		}

		const rootComments: (CommentEntityProps & {
			comments: CommentEntityProps[];
		})[] = [];

		const commentsMap = new Map<
			number,
			CommentEntityProps & { comments: CommentEntityProps[] }
		>();

		for (const subComment of comments) {
			if (subComment.parentId === null) {
				rootComments.push(subComment);
			} else {
				commentsMap.set(subComment.id, subComment);
			}
		}

		function toCommentNode({
			comments,
			...data
		}: CommentEntityProps & {
			comments: CommentEntityProps[];
		}): RecursiveComment {
			return {
				...data,
				comments: comments.map((comment) =>
					toCommentNode(
						commentsMap.get(comment.id) as CommentEntityProps & {
							comments: CommentEntityProps[];
						},
					),
				),
			};
		}

		return mapRecursiveCommentEntity({
			...data,
			comments: rootComments
				.sort((a, b) => {
					if (a.isPinned === b.isPinned) {
						return b.id - a.id;
					}
					return a.isPinned ? -1 : 1;
				})
				.map(toCommentNode),
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'CommentEntity', schema: CommentEntity },
			request: [
				{ type: 'body', name: 'CreateCommentDto', schema: CreateCommentDto },
			],
		},
	})
	async createComment({
		entityType,
		entityId,
		attachments,
		...data
	}: typeof CreateCommentDto.static) {
		const comment = await this.prismaService.comment
			.create({
				data: {
					...data,
					entity: entityType,
					[commentableToEntityIdKeyMapper[entityType]]: entityId,
					attachments: createMany(
						attachments?.map((attachment) => ({
							...attachment,
							entity: 'Comment',
						})),
					),
				},
				include: commentInclude,
			})
			.then(mapComment);

		return comment;
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'CommentEntity', schema: CommentEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateCommentDto', schema: UpdateCommentDto },
			],
		},
	})
	async updateComment(id: number, data: typeof UpdateCommentDto.static) {
		return this.prismaService.comment
			.update({ where: { id }, data, include: commentInclude })
			.then(mapComment);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'CommentEntity', schema: CommentEntity },
			request: [idParam()],
		},
	})
	async deleteComment(id: number) {
		return this.prismaService.comment
			.delete({ where: { id }, include: commentInclude })
			.then(mapComment);
	}
}

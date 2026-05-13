import { Controller } from '@nestjs/common';
import { contract } from '@repo/api-contracts';
import { TsRestHandler, tsRestHandler } from '@ts-rest/nest';
import { AuthUser } from '../../v1/auth/auth/decorators/user.decorator';
import { SessionUserEntity } from '../../v1/auth/sessions/entities/session-user.entity';
import { PeersService } from './peers.service';

@Controller()
export class PeersController {
	constructor(private readonly peersService: PeersService) {}

	@TsRestHandler(contract.peers.getPeers)
	async getPeers(@AuthUser() user: SessionUserEntity) {
		return tsRestHandler(contract.peers.getPeers, async () => {
			const peers = await this.peersService.getPeersForUser(user.id);

			return { status: 200, body: peers };
		});
	}

	// TODO Promise<unknown>
	@TsRestHandler(contract.peers.getPeer)
	async getPeer(@AuthUser() user: SessionUserEntity): Promise<unknown> {
		return tsRestHandler(contract.peers.getPeer, async ({ params }) => {
			const peer = await this.peersService.getPeer(user.id, params.peerId);
			if (!peer) {
				return { status: 404, body: null };
			}

			return { status: 200, body: peer };
		});
	}

	@TsRestHandler(contract.peers.createPeer)
	async createPeer(@AuthUser() user: SessionUserEntity) {
		return tsRestHandler(contract.peers.createPeer, async ({ body }) => {
			const peer = await this.peersService.createPeer(user.id, body);

			return { status: 201, body: peer };
		});
	}

	@TsRestHandler(contract.peers.getMessages)
	async getMessages(@AuthUser() user: SessionUserEntity) {
		return tsRestHandler(contract.peers.getMessages, async ({ params }) => {
			const messages = await this.peersService.getMessages(
				params.peerId,
				user.id,
			);

			return { status: 200, body: messages };
		});
	}

	@TsRestHandler(contract.peers.sendMessage)
	async sendMessage(@AuthUser() user: SessionUserEntity) {
		return tsRestHandler(
			contract.peers.sendMessage,
			async ({ body, params }) => {
				const message = await this.peersService.sendMessage(
					params.peerId,
					user.id,
					body,
				);

				return { status: 201, body: message };
			},
		);
	}
	// TODO Promise<unknown>
	@TsRestHandler(contract.peers.deleteMessage)
	async deleteMessage(@AuthUser() user: SessionUserEntity): Promise<unknown> {
		return tsRestHandler(contract.peers.deleteMessage, async ({ params }) => {
			await this.peersService.deleteMessage(
				params.peerId,
				params.messageId,
				user.id,
			);

			return { status: 204, body: null };
		});
	}
}

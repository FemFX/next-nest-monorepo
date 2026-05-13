import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { HttpEndpoint } from 'nestjs-typebox';
import { AuthSession } from '../auth/decorators/session.decorator';
import { AuthUser } from '../auth/decorators/user.decorator';
import { type SessionEntity, SessionEntitySchema } from './entities';
import type { SessionUserEntity } from './entities/session-user.entity';
import { SessionsService } from './sessions.service';

@ApiTags('sessions')
@Controller('sessions')
export class SessionsController {
	constructor(private readonly sessionsService: SessionsService) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список сессий',
		validate: {
			response: {
				schema: Type.Array(SessionEntitySchema),
			},
		},
	})
	async getSessions(@AuthUser() user: SessionUserEntity) {
		return this.sessionsService.getUserSessions(user.id);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/current',
		summary: 'Текущая сессия',
		validate: {
			response: {
				name: 'SessionEntity',
				schema: SessionEntitySchema,
			},
		},
	})
	async getCurrentSession(@AuthSession() session: SessionEntity) {
		return session;
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:id/revoke',
		summary: 'Отозвать сессию',
		validate: {
			request: [
				{
					type: 'param',
					name: 'id',
					schema: Type.String(),
				},
			],
		},
	})
	async revokeSession(id: string, @AuthSession() session: SessionEntity) {
		await this.sessionsService.invalidateSession(id, session.userId);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/revoke-all',
		summary: 'Отозвать все, кроме текущей',
	})
	async revokeAllSessions(@AuthSession() session: SessionEntity) {
		await this.sessionsService.invalidateUserSessions(
			session.userId,
			session.id,
		);
	}
}

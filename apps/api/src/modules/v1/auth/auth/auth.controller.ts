import { Controller, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { getClientIp } from '@supercharge/request-ip';
import type { Request, Response } from 'express';
import { HttpEndpoint } from 'nestjs-typebox';
import type { SessionEntity } from '../sessions/entities';
import { SessionsService } from '../sessions/sessions.service';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';
import { AuthSession } from './decorators/session.decorator';
import { SignInDto } from './dto';
import { createBlankSessionCookie, createSessionCookie } from './lib/cookies';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
	constructor(
		private readonly authService: AuthService,
		private readonly sessionsService: SessionsService,
	) {}

	@Public()
	@HttpEndpoint({
		method: 'POST',
		path: '/sign-in',
		summary: 'Войти в систему',
		validate: {
			request: [
				{
					type: 'body',
					name: 'SignInDto',
					schema: SignInDto,
				},
			],
		},
	})
	async signIn(
		data: typeof SignInDto.static,
		@Req() req: Request,
		@Res({ passthrough: true }) res: Response,
	) {
		const ip = getClientIp(req);
		const userId = await this.authService.signIn(data);
		const session = await this.sessionsService.createSession({
			headers: req.headers,
			ip,
			userId,
		});
		const cookie = createSessionCookie(session.id).serialize();
		res.setHeader('Set-Cookie', cookie);
		res.status(204);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/sign-out',
		summary: 'Выйти из системы',
	})
	async signOut(
		@Res({ passthrough: true }) res: Response,
		@AuthSession() session: SessionEntity,
	) {
		await this.authService.signOut(session.id, session.userId);
		const cookie = createBlankSessionCookie().serialize();
		res.setHeader('Set-Cookie', cookie);
		res.status(204);
	}
}

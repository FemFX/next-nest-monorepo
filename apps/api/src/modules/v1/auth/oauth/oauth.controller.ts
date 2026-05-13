import { Controller, HttpCode, HttpStatus, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { getClientIp } from '@supercharge/request-ip';
import type { Request, Response } from 'express';
import { HttpEndpoint } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';
import { Public } from '../auth/decorators/public.decorator';
import { createSessionCookie } from '../auth/lib/cookies';
import { SessionsService } from '../sessions/sessions.service';
import { OAuthService } from './oauth.service';
import {
	PathOAuthProvider,
	transformOAuthProvider,
} from './pipes/oauth-provider.pipe';

@ApiTags('oauth')
@Controller('oauth')
export class OAuthController {
	constructor(
		private readonly oAuthService: OAuthService,
		private readonly sessionsService: SessionsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:provider/authorize',
		summary: 'Начать аутентификацию',
		validate: {
			request: [
				{
					type: 'param',
					name: 'provider',
					// pipes: [OAuthProviderPipe],
					schema: t.Reference<PathOAuthProvider>('PathOAuthProvider'),
				},
			],
		},
	})
	@Public()
	@HttpCode(HttpStatus.FOUND)
	async oAuthAuthorize(
		provider: PathOAuthProvider,
		@Res({ passthrough: true }) res: Response,
	) {
		const { url, state } = await this.oAuthService.authorize(
			transformOAuthProvider(provider),
		);
		res.cookie('yandex_oauth_state', state, {
			path: '/',
			secure: process.env.NODE_ENV === 'production',
			httpOnly: true,
			maxAge: 1000 * 60 * 10,
			sameSite: 'lax',
		});
		res.redirect(url.toString());
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:provider/callback',
		summary: 'Обработать callback',
		validate: {
			request: [
				{
					type: 'param',
					name: 'provider',
					// pipes: [OAuthProviderPipe],
					schema: t.Reference<PathOAuthProvider>('PathOAuthProvider'),
				},
				{
					type: 'query',
					name: 'code',
					schema: Type.String(),
				},
				{
					type: 'query',
					name: 'state',
					schema: Type.String(),
				},
			],
		},
	})
	@Public()
	async oAuthCallback(
		provider: PathOAuthProvider,
		code: string,
		state: string,
		@Req() req: Request,
		@Res() res: Response,
	) {
		const ip = getClientIp(req);
		const userId = await this.oAuthService.callback(
			transformOAuthProvider(provider),
			{
				code,
				state,
				req,
			},
		);
		if (!userId) {
			res.redirect(`${process.env.CLIENT_URL}?error=account-not-found`);
			return;
		}
		const session = await this.sessionsService.createSession({
			headers: req.headers,
			ip,
			userId,
		});
		const cookie = createSessionCookie(session.id).serialize();
		if (cookie) {
			res.setHeader('Set-Cookie', cookie);
		}
		res.redirect(`${process.env.CLIENT_URL}${cookie ? '/dashboard' : ''}`);
	}
}

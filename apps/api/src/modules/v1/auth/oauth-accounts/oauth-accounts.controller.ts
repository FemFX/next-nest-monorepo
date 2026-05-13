import { Controller, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import type { Request, Response } from 'express';
import { HttpEndpoint } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';
import { AuthUser } from '../auth/decorators/user.decorator';
import { OAuthService } from '../oauth/oauth.service';
import {
	PathOAuthProvider,
	transformOAuthProvider,
} from '../oauth/pipes/oauth-provider.pipe';
import type { SessionUserEntity } from '../sessions/entities/session-user.entity';
import { OAuthAccountEntity } from './entities';
import { OAuthAccountsService } from './oauth-accounts.service';

@ApiTags('oauth-accounts')
@Controller('oauth/accounts')
export class OAuthAccountsController {
	constructor(
		private readonly oAuthAccountsService: OAuthAccountsService,
		private readonly oAuthService: OAuthService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(OAuthAccountEntity),
			},
		},
	})
	async getOAuthAccounts(@AuthUser() user: SessionUserEntity) {
		return this.oAuthAccountsService.findMany(user.id);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:provider',
		summary: 'Привязать аккаунт',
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
	async linkOAuthAccount(
		provider: PathOAuthProvider,
		@Res({ passthrough: true }) res: Response,
	) {
		const { url, state } = await this.oAuthService.linkAuthorize(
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
		summary: 'Привязать аккаунт (callback)',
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
	async linkOAuthAccountCallback(
		provider: PathOAuthProvider,
		code: string,
		state: string,
		@Req() req: Request,
		@Res() res: Response,
		@AuthUser() user: SessionUserEntity,
	) {
		const { providerUserId, providerId, payload } =
			await this.oAuthService.linkCallback(transformOAuthProvider(provider), {
				code,
				state,
				req,
			});

		await this.oAuthAccountsService.create({
			providerId,
			providerUserId,
			userId: user.id,
			payload,
		});
		res.redirect(`${process.env.CLIENT_URL}/profile`);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:providerId/:providerUserId',
		summary: 'Отвязать аккаунт',
		validate: {
			response: {
				name: 'OAuthAccountEntity',
				schema: OAuthAccountEntity,
			},
			request: [
				{
					type: 'param',
					name: 'providerId',
					// pipes: [OAuthProviderPipe],
					schema: t.Reference<PathOAuthProvider>('PathOAuthProvider'),
				},
				{
					type: 'param',
					name: 'providerUserId',
					schema: Type.String(),
				},
			],
		},
	})
	async unlinkOAuthAccount(
		providerId: PathOAuthProvider,
		providerUserId: string,
	) {
		return this.oAuthAccountsService.delete(
			transformOAuthProvider(providerId),
			providerUserId,
		);
	}
}

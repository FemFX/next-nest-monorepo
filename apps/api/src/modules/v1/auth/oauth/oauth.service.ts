import {
	BadRequestException,
	Inject,
	Injectable,
	InternalServerErrorException,
} from '@nestjs/common';
import { OAuthProvider } from '@prisma/client';
import type { Request } from 'express';
import { CustomPrismaService } from 'nestjs-prisma';
import { ConfigService } from 'src/providers/config/config.service';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';
import { OAuth2Provider } from './types';
import { YandexProfile } from './yandex/types';
import { YandexOAuthProvider } from './yandex/yandex-oauth.provider';

@Injectable()
export class OAuthService {
	private readonly yandexOAuth: OAuth2Provider;
	private readonly linkedYandexOAuth: OAuth2Provider;

	constructor(
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
		private readonly configService: ConfigService,
	) {
		this.yandexOAuth = new YandexOAuthProvider(
			configService.auth.oauth.yandex.id,
			configService.auth.oauth.yandex.secret,
			{
				redirectURI: configService.auth.oauth.yandex.callback,
			},
		);
		this.linkedYandexOAuth = new YandexOAuthProvider(
			configService.auth.oauth.yandex.id,
			configService.auth.oauth.yandex.secret,
			{
				redirectURI: configService.auth.oauth.yandex.linkCallback,
			},
		);
	}

	async authorize(provider: OAuthProvider) {
		switch (provider) {
			case 'Yandex': {
				const state = (await import('arctic')).generateState();
				const url = await this.yandexOAuth.createAuthorizationURL(state);
				return { url, state };
			}
		}
	}

	async linkAuthorize(provider: OAuthProvider) {
		switch (provider) {
			case 'Yandex': {
				const state = (await import('arctic')).generateState();
				const url = await this.linkedYandexOAuth.createAuthorizationURL(state);
				return { url, state };
			}
		}
	}

	async callback(
		provider: OAuthProvider,
		{
			code,
			state,
			req,
		}: {
			code: string;
			state: string;
			req: Request;
		},
	) {
		switch (provider) {
			case 'Yandex': {
				const storedState = req.cookies.yandex_oauth_state;
				if (!code || !state || !storedState || state !== storedState) {
					throw new BadRequestException();
				}

				try {
					const tokens = await this.yandexOAuth.validateAuthorizationCode(code);
					const profile = await this.getYandexProfile(tokens.accessToken);
					const existingAccount =
						await this.prismaService.client.oAuthAccount.findUnique({
							where: {
								providerId_providerUserId: {
									providerId: 'Yandex',
									providerUserId: profile.id,
								},
							},
							include: {
								user: true,
							},
						});
					if (
						!(
							existingAccount &&
							!existingAccount.user.isBanned &&
							!existingAccount.user.isRestricted
						)
					) {
						return null;
					}
					return existingAccount.user.id;
				} catch (error) {
					if (
						error instanceof (await import('arctic')).OAuth2RequestError &&
						error.message === 'bad_verification_code'
					) {
						throw new BadRequestException('Bad verification code');
					}
					throw new InternalServerErrorException();
				}
			}
		}
	}

	async linkCallback(
		provider: OAuthProvider,
		{
			code,
			state,
			req,
		}: {
			code: string;
			state: string;
			req: Request;
		},
	) {
		switch (provider) {
			case 'Yandex': {
				const storedState = req.cookies.yandex_oauth_state;
				if (!code || !state || !storedState || state !== storedState) {
					throw new BadRequestException();
				}

				try {
					const tokens = await this.yandexOAuth.validateAuthorizationCode(code);
					const profile = await this.getYandexProfile(tokens.accessToken);
					return {
						providerId: OAuthProvider.Yandex,
						providerUserId: profile.id,
						payload: {
							'@type': 'yandex',
							...profile,
						},
					};
				} catch (error) {
					if (
						error instanceof (await import('arctic')).OAuth2RequestError &&
						error.message === 'bad_verification_code'
					) {
						throw new BadRequestException('Bad verification code');
					}
					throw new InternalServerErrorException();
				}
			}
		}
	}

	private async getYandexProfile(accessToken: string): Promise<YandexProfile> {
		const profileResponse = await fetch(
			'https://login.yandex.ru/info?format=json',
			{ headers: { Authorization: `Bearer ${accessToken}` } },
		);
		return (await profileResponse.json()) as YandexProfile;
	}
}

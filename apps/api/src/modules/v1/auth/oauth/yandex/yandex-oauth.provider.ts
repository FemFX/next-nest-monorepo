import { createDate } from 'src/libs/create-date';
import { TimeSpan } from 'src/libs/time-span';
import { OAuth2Provider } from '../types';

const authorizeEndpoint = 'https://oauth.yandex.ru/authorize';
const tokenEndpoint = 'https://oauth.yandex.ru/token';

export class YandexOAuthProvider implements OAuth2Provider {
	private readonly clientSecret: string;
	private readonly clientId: string;
	private readonly redirectURI: string | undefined;

	constructor(
		clientId: string,
		clientSecret: string,
		options?: {
			redirectURI: string;
		},
	) {
		this.clientId = clientId;
		this.clientSecret = clientSecret;
		this.redirectURI = options?.redirectURI;
	}

	private async getClient() {
		return new (await import('arctic')).OAuth2Client(
			this.clientId,
			this.clientSecret,
			this.redirectURI || null,
		);
	}

	public async createAuthorizationURL(
		state: string,
		options?: {
			scopes?: string[];
		},
	): Promise<URL> {
		const client = await this.getClient();
		return client.createAuthorizationURL(
			authorizeEndpoint,
			state,
			options?.scopes ?? [],
		);
	}

	public async validateAuthorizationCode(code: string): Promise<YandexTokens> {
		const client = await this.getClient();
		const result = await client.validateAuthorizationCode(
			tokenEndpoint,
			code,
			null,
		);
		return {
			accessToken: result.accessToken(),
			refreshToken: result.refreshToken(),
			accessTokenExpiresAt: createDate(
				new TimeSpan(result.accessTokenExpiresInSeconds(), 's'),
			),
		};
	}

	public async refreshAccessToken(refreshToken: string): Promise<YandexTokens> {
		const client = await this.getClient();
		const result = await client.refreshAccessToken(
			tokenEndpoint,
			refreshToken,
			[],
		);
		return {
			accessToken: result.accessToken(),
			refreshToken: result.refreshToken(),
			accessTokenExpiresAt: createDate(
				new TimeSpan(result.accessTokenExpiresInSeconds(), 's'),
			),
		};
	}
}

export interface YandexTokens {
	accessToken: string;
	refreshToken: string;
	accessTokenExpiresAt: Date;
}

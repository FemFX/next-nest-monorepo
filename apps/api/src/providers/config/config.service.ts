import { Injectable } from '@nestjs/common';

import { ConfigService as NestConfigService } from '@nestjs/config';
import { ThrottlerOptions } from '@nestjs/throttler';
import { Units, default as parse } from 'parse-duration';

@Injectable()
export class ConfigService extends NestConfigService {
	get isDevelopment(): boolean {
		return this.nodeEnv === 'development';
	}

	get isProduction(): boolean {
		return this.nodeEnv === 'production';
	}

	get isStaging(): boolean {
		return this.nodeEnv === 'staging';
	}

	get isTest(): boolean {
		return this.nodeEnv === 'test';
	}

	get nodeEnv(): string {
		return this.getString('NODE_ENV');
	}

	get throttler(): ThrottlerOptions {
		return {
			ttl: this.getDuration('THROTTLER_TTL', 'second'),
			limit: this.getNumber('THROTTLER_LIMIT'),
			// storage: new ThrottlerStorageRedisService(new Redis(this.redis)),
		};
	}

	get s3() {
		return {
			region: this.getString('S3_REGION'),
			endpoint: this.getString('S3_ENDPOINT'),
			bucket: this.getString('S3_BUCKET'),
			accessKeyId: this.getString('S3_ACCESS_KEY_ID'),
			accessKey: this.getString('S3_SECRET_ACCESS_KEY'),
		};
	}

	get documentationEnabled(): boolean {
		return this.getBoolean('ENABLE_DOCUMENTATION');
	}

	get proxyEnabled(): boolean {
		return this.getBoolean('ENABLE_PROXY');
	}

	get telegram() {
		return {
			botToken: this.getString('BOT_TOKEN'),
		};
	}

	get app() {
		return {
			api: {
				port: this.getNumber('API_PORT'),
				host: this.getString('API_HOST'),
				version: this.getString('API_VERSION'),
				url: this.getString('API_URL'),
			},
			client: {
				url: this.getString('CLIENT_URL'),
			},
		};
	}

	get auth() {
		return {
			oauth: {
				yandex: {
					id: this.getString('AUTH_YANDEX_ID'),
					secret: this.getString('AUTH_YANDEX_SECRET'),
					callback: `${this.app.api.url}/api/oauth/yandex/callback`,
					linkCallback: `${this.app.api.url}/api/oauth/accounts/yandex/callback`,
				},
			},
		};
	}

	private getNumber(key: string): number {
		try {
			return Number(this.getOrThrow(key));
		} catch {
			throw new Error(`${key} environment variable is not a number`);
		}
	}

	private getDuration(key: string, format?: Units): number {
		const duration = parse(this.getString(key), format);
		if (duration === undefined || duration === null) {
			throw new Error(`${key} environment variable is not a valid duration`);
		}
		return duration;
	}

	private getBoolean(key: string): boolean {
		try {
			return Boolean(JSON.parse(this.getOrThrow(key)));
		} catch {
			throw new Error(`${key} env var is not a boolean`);
		}
	}

	private getString(key: string): string {
		return this.getOrThrow(key).replaceAll('\\n', '\n');
	}
}

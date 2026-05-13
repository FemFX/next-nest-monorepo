import { CacheModule } from '@nestjs/cache-manager';
import { Logger, Module, type OnApplicationShutdown } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { ThrottlerModule } from '@nestjs/throttler';
import { ClsModule, ClsService } from 'nestjs-cls';
import { LoggerModule } from 'nestjs-pino';
import { ConfigModule } from 'src/providers/config/config.module';
import { ConfigService } from 'src/providers/config/config.service';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { APP_FILTER } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { SentryGlobalFilter, SentryModule } from '@sentry/nestjs/setup';
import { TsRestModule } from '@ts-rest/nest';
import { enhance } from '@zenstackhq/runtime';
import { ZenStackModule } from '@zenstackhq/server/nestjs';
import { blue, green, magenta, red, white } from 'colorette';
import {
	AcceptLanguageResolver,
	CookieResolver,
	HeaderResolver,
	I18nModule,
	QueryResolver,
} from 'nestjs-i18n';
import { CustomPrismaModule } from 'nestjs-prisma';
import { extendedPrismaClient } from 'src/providers/prisma/prisma';
import { V1Module } from '../v1';
import { V2Module } from '../v2';
import { V3Module } from '../v3';
import { V4Module } from '../v4';

@Module({
	imports: [
		TsRestModule.register({
			isGlobal: true,
			jsonQuery: true,
			validateResponses: true,
		}),
		SentryModule.forRoot(),
		ClsModule.forRoot({
			global: true,
			middleware: {
				mount: true,
			},
		}),
		CustomPrismaModule.forRootAsync({
			name: 'PrismaService',
			isGlobal: true,
			useFactory: () => {
				return extendedPrismaClient;
			},
		}),
		ZenStackModule.registerAsync({
			global: true,
			// @ts-ignore
			useFactory: (cls: ClsService) => {
				return {
					getEnhancedPrisma: () =>
						// @ts-ignore
						enhance(extendedPrismaClient, { user: cls.get('auth') }),
				};
			},
			inject: [ClsService],
		}),
		ScheduleModule.forRoot(),
		I18nModule.forRoot({
			fallbackLanguage: 'ru',
			loaderOptions: {
				path: 'src/i18n/',
				watch: true,
			},
			resolvers: [
				new QueryResolver(['lang', 'l']),
				new HeaderResolver(['x-custom-lang']),
				new CookieResolver(),
				AcceptLanguageResolver,
			],
			fallbacks: {
				'ru-*': 'ru',
				'en-*': 'en',
			},
		}),
		LoggerModule.forRoot({
			pinoHttp: {
				redact: [
					'req.headers',
					'res.headers',
					'req.body.password',
					'req.body.token',
				],
				level: process.env.NODE_ENV !== 'production' ? 'debug' : 'info',
				transport:
					process.env.NODE_ENV !== 'production'
						? {
								target: 'pino-pretty',
								options: {
									colorize: true,
									translateTime: 'SYS:standard',
									ignore: 'pid,hostname',
									singleLine: true,
									compact: true,
								},
							}
						: undefined,
				customSuccessMessage: (req, res, responseTime) => {
					return `${magenta(`[${req.id.toString()}]: ${blue(`${req.method} ${req.url}`)}`)} ${white(`(took ${responseTime}ms) `)}`;
				},
				customErrorMessage: (req, res, err) => {
					const method = req.method ? `${green(req.method)} ` : '';
					const url = req.url ? `${blue(req.url)} ` : '';
					const statusCode = res.statusCode ? `${res.statusCode} ` : '';
					return `${method}${url}failed with status ${statusCode}: ${red(
						err.message,
					)}`;
				},
			},
		}),
		TerminusModule,
		ConfigModule,
		CacheModule.register({
			ttl: 5 * 1000,
			max: 1000,
			isGlobal: true,
		}),
		ThrottlerModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: (configService: ConfigService) => ({
				throttlers: [configService.throttler],
			}),
			inject: [ConfigService],
		}),
		// TelegramModule,
		V1Module,
		V2Module,
		V3Module,
		V4Module,
	],
	controllers: [AppController],
	providers: [
		AppService,
		{
			provide: APP_FILTER,
			useClass: SentryGlobalFilter,
		},
	],
})
export class AppModule implements OnApplicationShutdown {
	onApplicationShutdown(signal: string): void {
		Logger.debug(`Application shut down (signal: ${signal})`);
	}
}

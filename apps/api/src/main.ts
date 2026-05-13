import './instrument';
import './polyfills';
import { VersioningType } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import {
	ExpressAdapter,
	NestExpressApplication,
} from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import helmet, { HelmetOptions } from 'helmet';
import { ClsService } from 'nestjs-cls';
import { Logger } from 'nestjs-pino';
import { configureNestJsTypebox } from 'nestjs-typebox';
import { setupSwagger } from './app.swagger';
import { PrismaClientExceptionFilter } from './filters/prisma-client-exception.filter';
import { LoggingInterceptor } from './interceptor/LoggingInterceptor';
import { AppModule } from './modules/app/app.module';
import { AuthModule } from './modules/v1/auth';
import { AuthGuard } from './modules/v1/auth/auth/guards/auth.guard';
import { SessionsService } from './modules/v1/auth/sessions/sessions.service';
import { ConfigModule } from './providers/config/config.module';
import { ConfigService } from './providers/config/config.service';
import { ZodValidationPipe } from './v3/pipes/zod-validation.pipe';

configureNestJsTypebox({
	patchSwagger: true,
	setFormats: true,
});

async function bootstrap() {
	const client1Url = process.env.CLIENT_URL;
	const client2Url = process.env.CLIENT2_URL;
	const client3Url = process.env.CLIENT3_URL;
	const gatewayUrl = process.env.GATEWAY_URL ?? '';

	if (!client1Url || !client2Url || !client3Url) {
		throw new Error('process.env.CLIENT_URL not set');
	}
	const origins = [client1Url, client2Url, client3Url];
	if (gatewayUrl) {
		origins.push(gatewayUrl);
	}
	const app = await NestFactory.create<NestExpressApplication>(
		AppModule,
		new ExpressAdapter(),
		{
			bufferLogs: true,
			cors: {
				origin: origins,
				methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
				credentials: true,
				allowedHeaders: 'Content-Type, Accept, Authorization',
			},
		},
	);

	app.setGlobalPrefix('/api');
	app.useGlobalInterceptors(new LoggingInterceptor());

	const configService = app.select(ConfigModule).get(ConfigService);
	const sessionsService = app.select(AuthModule).get(SessionsService);
	const reflector = app.get(Reflector);
	const cls = app.get(ClsService);

	if (configService.proxyEnabled) {
		app.enable('trust proxy');
	}
	if (!configService.isDevelopment) {
		app.enableShutdownHooks();
	}
	app.enableVersioning({
		type: VersioningType.URI,
	});

	app.useLogger(app.get(Logger));

	let helmetOptions: HelmetOptions = {};
	if (configService.documentationEnabled) {
		helmetOptions = {
			crossOriginResourcePolicy: false,
			crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
			contentSecurityPolicy: {
				directives: {
					...helmet.contentSecurityPolicy.getDefaultDirectives(),
					'default-src': [`'self'`, 'unpkg.com'],
					'style-src': [
						`'self'`,
						`'unsafe-inline'`,
						'cdn.jsdelivr.net',
						'fonts.googleapis.com',
						'unpkg.com',
					],
					'font-src': [
						`'self'`,
						'fonts.gstatic.com',
						'data:',
						'fonts.scalar.com',
					],
					'img-src': [`'self'`, 'data:', 'cdn.jsdelivr.net'],
					'script-src': [
						`'self'`,
						`https: 'unsafe-inline'`,
						'cdn.jsdelivr.net',
						`'unsafe-eval'`,
					],
				},
			},
		};
	}
	app.use(helmet(helmetOptions));
	app.use(cookieParser());
	app.useGlobalFilters(new PrismaClientExceptionFilter(reflector));
	app.useGlobalGuards(new AuthGuard(sessionsService, reflector, cls));
	app.useGlobalPipes(new ZodValidationPipe());

	setupSwagger(app, configService);

	await app.listen(configService.app.api.port);
}

void bootstrap();

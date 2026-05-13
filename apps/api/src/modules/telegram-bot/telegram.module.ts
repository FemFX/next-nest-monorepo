import * as https from 'node:https';
import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { ConfigModule } from 'src/providers/config/config.module';
import { ConfigService } from 'src/providers/config/config.service';
import { sessionMiddleware } from './middleware/session.middleware';
import { TelegramBotModule } from './src/telegram-bot.module';
import { TelegramController } from './telegram.controller';
import { TelegramService } from './telegram.service';

@Module({
	imports: [
		TelegrafModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: (configService: ConfigService) => ({
				token: configService.telegram.botToken,
				middlewares: [sessionMiddleware],
				include: [TelegramBotModule],
				options: {
					telegram: {
						agent: new https.Agent({
							keepAlive: false,
						}),
					},
				},
			}),
			inject: [ConfigService],
		}),
		TelegramBotModule,
	],
	controllers: [TelegramController],
	providers: [TelegramService],
	exports: [TelegrafModule],
})
export class TelegramModule {}

import { Module } from '@nestjs/common';
import { PeersModule } from './peers/peers.module';
import { PresenceModule } from './presence/presence.module';
import { PusherModule } from './pusher/pusher.module';
import { TelegramNotificationsModule } from './telegram-notifications/telegram-notifications.module';

@Module({
	imports: [
		PresenceModule,
		PeersModule,
		PusherModule,
		TelegramNotificationsModule,
	],
})
export class V4Module {}

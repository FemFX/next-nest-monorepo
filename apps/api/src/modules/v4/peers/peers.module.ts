import { Module } from '@nestjs/common';
import { SessionsService } from '../../v1/auth/sessions/sessions.service';
import { PusherModule } from '../pusher/pusher.module';
import { TelegramNotificationsModule } from '../telegram-notifications/telegram-notifications.module';
import { PeersController } from './peers.controller';
import { PeersGateway } from './peers.gateway';
import { PeersService } from './peers.service';

@Module({
	imports: [PusherModule, TelegramNotificationsModule],
	controllers: [PeersController],
	providers: [PeersService, PeersGateway, SessionsService],
})
export class PeersModule {}

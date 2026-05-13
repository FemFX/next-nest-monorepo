import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications';

@Module({
	controllers: [NotificationsController],
})
export class ProfileModule {}

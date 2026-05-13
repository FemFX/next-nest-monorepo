import { Body, Controller, Post } from '@nestjs/common';
import { Public } from 'src/modules/v1/auth/auth/decorators/public.decorator';
import { PusherService } from './pusher.service';

@Controller('pusher/notifications')
export class PusherController {
	constructor(private readonly pusherService: PusherService) {}
	@Public()
	@Post('send')
	async sendNotification(
		@Body() {
			userId,
			title,
			message,
		}: { userId: number; title: string; message: string },
	) {
		return this.pusherService.sendNotification({
			userId,
			title,
			body: message,
		});
	}
}

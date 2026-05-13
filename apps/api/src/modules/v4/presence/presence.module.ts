import { Module } from '@nestjs/common';

import { SessionsService } from '../../v1/auth/sessions/sessions.service';
import { PresenceGateway } from './presence.gateway';

@Module({
	providers: [PresenceGateway, SessionsService],
})
export class PresenceModule {}

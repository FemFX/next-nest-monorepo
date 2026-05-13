import { Module } from '@nestjs/common';
import { OAuthAccountsModule } from '../oauth-accounts/oauth-accounts.module';
import { SessionsService } from '../sessions/sessions.service';
import { OAuthController } from './oauth.controller';
import { OAuthService } from './oauth.service';

@Module({
	imports: [OAuthAccountsModule],
	controllers: [OAuthController],
	providers: [OAuthService, SessionsService],
})
export class OAuthModule {}

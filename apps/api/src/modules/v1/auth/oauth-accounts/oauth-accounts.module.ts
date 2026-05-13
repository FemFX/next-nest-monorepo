import { Module } from '@nestjs/common';
import { OAuthService } from '../oauth/oauth.service';
import { OAuthAccountsController } from './oauth-accounts.controller';
import { OAuthAccountsService } from './oauth-accounts.service';

@Module({
	controllers: [OAuthAccountsController],
	providers: [OAuthAccountsService, OAuthService],
})
export class OAuthAccountsModule {}

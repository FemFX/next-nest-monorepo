import { Module } from '@nestjs/common';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { OAuthModule } from './oauth/oauth.module';
import { SessionsModule } from './sessions/sessions.module';
import { SessionsService } from './sessions/sessions.service';

@Module({
	imports: [OAuthModule, SessionsModule],
	controllers: [AuthController],
	providers: [AuthService, SessionsService],
})
export class AuthModule {}

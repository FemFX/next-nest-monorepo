import { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';
import { SessionUserEntity } from '../../sessions/entities/session-user.entity';

export function AuthUser() {
	return createParamDecorator((_data: unknown, context: ExecutionContext) => {
		const request = context.switchToHttp().getRequest();
		return request.auth_user as SessionUserEntity;
	})();
}

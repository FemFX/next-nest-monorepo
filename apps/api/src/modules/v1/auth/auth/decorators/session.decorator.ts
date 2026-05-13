import { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';
import { SessionEntity } from '../../sessions/entities';

export function AuthSession() {
	return createParamDecorator((_data: unknown, context: ExecutionContext) => {
		const request = context.switchToHttp().getRequest();
		return request.auth_session as SessionEntity;
	})();
}

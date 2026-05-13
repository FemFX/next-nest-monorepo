import { type ExecutionContext, createParamDecorator } from '@nestjs/common';
import type { Request } from 'express';
import { bearerToken } from 'src/libs/auth/bearer-token';

export const SessionToken = createParamDecorator(
	(data: unknown, ctx: ExecutionContext) => {
		const request = ctx.switchToHttp().getRequest<Request>();
		return bearerToken(request.headers.authorization);
	},
);

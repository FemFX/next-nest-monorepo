import {
	CanActivate,
	type ExecutionContext,
	Injectable,
	UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ClsService } from 'nestjs-cls';
import { bearerToken } from 'src/libs/auth/bearer-token';
import { Context as TelegrafContext } from 'telegraf';
import { SessionsService } from '../../sessions/sessions.service';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { sessionCookieName } from '../lib/constants';
import { createBlankSessionCookie, createSessionCookie } from '../lib/cookies';

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(
		private readonly sessionsService: SessionsService,
		private readonly reflector: Reflector,
		private readonly cls: ClsService,
	) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
			context.getHandler(),
			context.getClass(),
		]);

		if (isPublic) {
			return true;
		}

		const request = context.switchToHttp().getRequest();

		if (context.getType<'http' | 'ws' | 'rpc' | 'telegraf'>() === 'telegraf') {
			const [telegrafContext] = context.getArgs<[TelegrafContext]>();
			const chatId = telegrafContext.message?.chat.id;
			if (chatId) {
				const user = await this.sessionsService.getSessionUserByChatId(chatId);
				if (!user) {
					await telegrafContext.reply(
						'Мы не нашли ваш аккаунт. Скопируйте токен из вашего профиля и отправьте его сюда с командой /start.',
					);
					return false;
				}

				request.auth_user = user;
				return true;
			}
			return false;
		}
		let token = bearerToken(request.headers.authorization);
		if (!token) {
			token = request.cookies[sessionCookieName];
		}
		if (!token) {
			throw new UnauthorizedException();
		}
		const result = await this.sessionsService.validateSession(token);
		const response = context.switchToHttp().getResponse();
		if (!result) {
			response.setHeader('Set-Cookie', createBlankSessionCookie().serialize());
			throw new UnauthorizedException();
		}
		if (result.fresh) {
			response.setHeader(
				'Set-Cookie',
				createSessionCookie(result.id).serialize(),
			);
		}
		request.auth_user = result.user;
		request.auth_session = result;

		this.cls.set('userId', result.user.id);
		this.cls.set('auth', result.user);

		return true;
	}
}

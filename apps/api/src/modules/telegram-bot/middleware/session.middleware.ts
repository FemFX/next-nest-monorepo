import { Context, MiddlewareFn, session } from 'telegraf';

export const sessionMiddleware: MiddlewareFn<Context> = session();

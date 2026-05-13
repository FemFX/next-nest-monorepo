import { CookieController } from 'src/libs/cookie-controller';
import { TimeSpan } from 'src/libs/time-span';
import { sessionCookieName } from './constants';

const sessionCookieController = new CookieController(
	sessionCookieName,
	{
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		// set to `true` when using HTTPS
		secure: process.env.NODE_ENV === 'production',
	},
	{
		// this sets cookies with super long expiration
		// since Next.js doesn't allow Lucia to extend cookie expiration when rendering pages
		expiresIn: new TimeSpan(365 * 2, 'd'),
	},
);

export function readSessionCookie(cookieHeader: string): string | null {
	return sessionCookieController.parse(cookieHeader);
}

export function createSessionCookie(sessionId: string) {
	return sessionCookieController.createCookie(sessionId);
}

export function createBlankSessionCookie() {
	return sessionCookieController.createBlankCookie();
}

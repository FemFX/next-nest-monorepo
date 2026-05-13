import { checkRoleAccess } from '@/lib/check-role-access';
import { env } from '@/lib/env';
import type { SessionEntity, SessionUserEntity } from '@manage-easy/sdk/types';
import { type NextRequest, NextResponse } from 'next/server';

const publicRoutes = ['/'];

const getCookieValue = (
	cookieHeader: string,
	cookieName: string,
): string | null => {
	const cookies = cookieHeader.split(';').map((cookie) => cookie.trim());
	const targetCookie = cookies.find((c) => c.startsWith(`${cookieName}=`));
	return targetCookie ? targetCookie.split('=')[1] : null;
};

const checkAuth = async (
	cookie: string,
): Promise<
	| { isAuthenticated: false; user: null }
	| { isAuthenticated: true; user: SessionUserEntity }
> => {
	let isAuthenticated = false;
	let user = null;

	const token = getCookieValue(cookie, 'auth_session');

	const headers: HeadersInit = {
		'Content-Type': 'application/json',
		Accept: 'application/json',
		Cookie: cookie,
	};
	if (token) {
		headers.Authorization = `Bearer ${token}`;
	}

	const result = await fetch(
		`${env.NEXT_PUBLIC_API_URL}/api/sessions/current`,
		{
			method: 'GET',
			headers,
			credentials: 'include',
		},
	);
	if (result.ok) {
		isAuthenticated = true;
	}

	if (isAuthenticated) {
		const data = (await result.json()) as SessionEntity;
		user = data.user;

		return { isAuthenticated, user };
	}

	return { isAuthenticated, user };
};

export async function middleware(req: NextRequest): Promise<NextResponse> {
	const path = req.nextUrl.pathname;
	const isPublicRoute = publicRoutes.includes(path);
	const isProtectedRoute = !isPublicRoute;

	let isAuthorization = false;

	const result = await checkAuth(req.headers.get('cookie') || '');

	if (result.isAuthenticated) {
		isAuthorization = checkRoleAccess({
			role: result.user.role,
			isAdmin: result.user.isAdmin || result.user.role.includes('Director'),
			url: path,
		});
	}

	if (isProtectedRoute && !result.isAuthenticated) {
		return NextResponse.redirect(new URL('/', req.nextUrl));
	}
	if (isProtectedRoute && result.isAuthenticated && !isAuthorization) {
		return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
	}
	if (isPublicRoute && result.isAuthenticated) {
		return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		'/((?!api|_next/static|_next/image|manifest.webmanifest|favicon.ico|favicon.svg|.*\\.png$).*)',
	],
};

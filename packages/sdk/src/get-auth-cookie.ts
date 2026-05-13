'use server';

import { cookies } from 'next/headers';

export async function getAuthCookie() {
	return cookies().then((e) => e.get('auth_session')?.value);
}

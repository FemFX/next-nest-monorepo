'use server';

import client, { RequestConfig } from '@manage-easy/sdk/client';
import { SignInDto } from '@manage-easy/sdk/types';
import { cookies } from 'next/headers';
import { SignIn } from './use-sign-in';

export async function signInSetCookie({
	data,
	clientOptions,
}: { clientOptions: Partial<RequestConfig<SignInDto>>; data: SignInDto }) {
	const res = await client<SignIn['data'], SignIn['error'], SignIn['request']>({
		method: 'post',
		url: '/api/auth/sign-in',
		data,
		...clientOptions,
	});

	const cookieName = 'auth_session';

	const cookie = (res.headers?.['set-cookie'] as string[])
		.find((cookie) => cookie.includes(cookieName))
		?.match(new RegExp(`^${cookieName}=(.+?);`))?.[1];
	console.log({ cookie });

	(await cookies()).set(cookieName, cookie as string, {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
	});

	return res.data;
}

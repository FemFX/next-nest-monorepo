import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { SignOutMutationResponse } from '../../../types/auth/SignOut';

/**
 * @summary Выйти из системы
 * @link /api/auth/sign-out
 */
export async function signOut(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SignOutMutationResponse>> {
	const res = await client<SignOutMutationResponse>({
		method: 'post',
		url: '/api/auth/sign-out',
		...options,
	});
	return res;
}

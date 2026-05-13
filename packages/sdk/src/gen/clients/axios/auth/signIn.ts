import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SignInMutationRequest,
	SignInMutationResponse,
} from '../../../types/auth/SignIn';

/**
 * @summary Войти в систему
 * @link /api/auth/sign-in
 */
export async function signIn(
	data: SignInMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SignInMutationResponse>> {
	const res = await client<SignInMutationResponse, SignInMutationRequest>({
		method: 'post',
		url: '/api/auth/sign-in',
		data,
		...options,
	});
	return res;
}

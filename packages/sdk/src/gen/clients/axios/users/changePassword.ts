import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ChangePasswordMutationRequest,
	ChangePasswordMutationResponse,
	ChangePasswordPathParams,
} from '../../../types/users/ChangePassword';

/**
 * @description Смена пароля пользователя.
 * @summary Сменить пароль
 * @link /api/users/:id/password
 */
export async function changePassword(
	id: ChangePasswordPathParams['id'],
	data: ChangePasswordMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ChangePasswordMutationResponse>> {
	const res = await client<
		ChangePasswordMutationResponse,
		ChangePasswordMutationRequest
	>({ method: 'patch', url: `/api/users/${id}/password`, data, ...options });
	return res;
}

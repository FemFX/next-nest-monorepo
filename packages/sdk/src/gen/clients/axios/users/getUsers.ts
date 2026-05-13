import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetUsersQueryParams,
	GetUsersQueryResponse,
} from '../../../types/users/GetUsers';

/**
 * @description Получение списка пользователей.
 * @summary Список
 * @link /api/users
 */
export async function getUsers(
	params?: GetUsersQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetUsersQueryResponse>> {
	const res = await client<GetUsersQueryResponse>({
		method: 'get',
		url: '/api/users',
		params,
		...options,
	});
	return res;
}

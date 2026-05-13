import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetUsersOptionsQueryParams,
	GetUsersOptionsQueryResponse,
} from '../../../types/users/GetUsersOptions';

/**
 * @description Получение пользователей в формате ключ-значение (value-content).
 * @summary Список опций
 * @link /api/users/options
 */
export async function getUsersOptions(
	params?: GetUsersOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetUsersOptionsQueryResponse>> {
	const res = await client<GetUsersOptionsQueryResponse>({
		method: 'get',
		url: '/api/users/options',
		params,
		...options,
	});
	return res;
}

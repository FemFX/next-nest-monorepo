import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetUserPathParams,
	GetUserQueryResponse,
} from '../../../types/users/GetUser';

/**
 * @description Поиск конкретного пользователя по идентификатору.
 * @summary Найти
 * @link /api/users/:id
 */
export async function getUser(
	id: GetUserPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetUserQueryResponse>> {
	const res = await client<GetUserQueryResponse>({
		method: 'get',
		url: `/api/users/${id}`,
		...options,
	});
	return res;
}

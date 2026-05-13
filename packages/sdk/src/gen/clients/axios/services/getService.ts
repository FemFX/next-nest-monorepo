import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetServicePathParams,
	GetServiceQueryResponse,
} from '../../../types/services/GetService';

/**
 * @description Поиск конкретного сервиса по идентификатору.
 * @summary Найти
 * @link /api/services/:id
 */
export async function getService(
	id: GetServicePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetServiceQueryResponse>> {
	const res = await client<GetServiceQueryResponse>({
		method: 'get',
		url: `/api/services/${id}`,
		...options,
	});
	return res;
}

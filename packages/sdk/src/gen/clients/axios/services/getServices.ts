import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetServicesQueryResponse } from '../../../types/services/GetServices';

/**
 * @description Получение сервисов измерения в формате ключ-значение (value-content).
 * @summary Список опций
 * @link /api/services
 */
export async function getServices(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetServicesQueryResponse>> {
	const res = await client<GetServicesQueryResponse>({
		method: 'get',
		url: '/api/services',
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetTasksOptionsQueryResponse } from '../../../types/tasks/GetTasksOptions';

/**
 * @summary Опции
 * @link /api/tasks/options
 */
export async function getTasksOptions(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTasksOptionsQueryResponse>> {
	const res = await client<GetTasksOptionsQueryResponse>({
		method: 'get',
		url: '/api/tasks/options',
		...options,
	});
	return res;
}

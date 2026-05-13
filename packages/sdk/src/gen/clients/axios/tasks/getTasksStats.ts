import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetTasksStatsQueryResponse } from '../../../types/tasks/GetTasksStats';

/**
 * @summary Статистика
 * @link /api/tasks/stats
 */
export async function getTasksStats(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTasksStatsQueryResponse>> {
	const res = await client<GetTasksStatsQueryResponse>({
		method: 'get',
		url: '/api/tasks/stats',
		...options,
	});
	return res;
}

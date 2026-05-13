import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTasksQueryParams,
	GetTasksQueryResponse,
} from '../../../types/tasks/GetTasks';

/**
 * @summary Список
 * @link /api/tasks
 */
export async function getTasks(
	params?: GetTasksQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTasksQueryResponse>> {
	const res = await client<GetTasksQueryResponse>({
		method: 'get',
		url: '/api/tasks',
		params,
		...options,
	});
	return res;
}

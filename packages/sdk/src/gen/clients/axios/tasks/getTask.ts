import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTaskPathParams,
	GetTaskQueryResponse,
} from '../../../types/tasks/GetTask';

/**
 * @summary Найти
 * @link /api/tasks/:id
 */
export async function getTask(
	id: GetTaskPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTaskQueryResponse>> {
	const res = await client<GetTaskQueryResponse>({
		method: 'get',
		url: `/api/tasks/${id}`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTaskEntitiesPathParams,
	GetTaskEntitiesQueryResponse,
} from '../../../types/tasksEntities/GetTaskEntities';

/**
 * @summary Список
 * @link /api/tasks/:id/relations
 */
export async function getTaskEntities(
	id: GetTaskEntitiesPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTaskEntitiesQueryResponse>> {
	const res = await client<GetTaskEntitiesQueryResponse>({
		method: 'get',
		url: `/api/tasks/${id}/relations`,
		...options,
	});
	return res;
}

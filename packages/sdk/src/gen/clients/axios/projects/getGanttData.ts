import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetGanttDataPathParams,
	GetGanttDataQueryResponse,
} from '../../../types/projects/GetGanttData';

/**
 * @summary Получить данные
 * @link /api/projects/:id/gantt
 */
export async function getGanttData(
	id: GetGanttDataPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetGanttDataQueryResponse>> {
	const res = await client<GetGanttDataQueryResponse>({
		method: 'get',
		url: `/api/projects/${id}/gantt`,
		...options,
	});
	return res;
}

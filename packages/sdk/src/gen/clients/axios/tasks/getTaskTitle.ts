import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTaskTitlePathParams,
	GetTaskTitleQueryResponse,
} from '../../../types/tasks/GetTaskTitle';

/**
 * @summary Получить название
 * @link /api/tasks/:id/title
 */
export async function getTaskTitle(
	id: GetTaskTitlePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTaskTitleQueryResponse>> {
	const res = await client<GetTaskTitleQueryResponse>({
		method: 'get',
		url: `/api/tasks/${id}/title`,
		...options,
	});
	return res;
}

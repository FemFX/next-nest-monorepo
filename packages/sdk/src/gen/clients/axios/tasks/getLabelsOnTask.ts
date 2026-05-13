import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetLabelsOnTaskPathParams,
	GetLabelsOnTaskQueryResponse,
} from '../../../types/tasks/GetLabelsOnTask';

/**
 * @summary Список
 * @link /api/tasks/tasks/:taskId/labels
 */
export async function getLabelsOnTask(
	taskId: GetLabelsOnTaskPathParams['taskId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetLabelsOnTaskQueryResponse>> {
	const res = await client<GetLabelsOnTaskQueryResponse>({
		method: 'get',
		url: `/api/tasks/tasks/${taskId}/labels`,
		...options,
	});
	return res;
}

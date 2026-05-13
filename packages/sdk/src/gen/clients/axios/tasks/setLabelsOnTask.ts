import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SetLabelsOnTaskMutationRequest,
	SetLabelsOnTaskMutationResponse,
	SetLabelsOnTaskPathParams,
} from '../../../types/tasks/SetLabelsOnTask';

/**
 * @summary Установить метки на задаче
 * @link /api/tasks/tasks/:taskId/labels
 */
export async function setLabelsOnTask(
	taskId: SetLabelsOnTaskPathParams['taskId'],
	data: SetLabelsOnTaskMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SetLabelsOnTaskMutationResponse>> {
	const res = await client<
		SetLabelsOnTaskMutationResponse,
		SetLabelsOnTaskMutationRequest
	>({
		method: 'put',
		url: `/api/tasks/tasks/${taskId}/labels`,
		data,
		...options,
	});
	return res;
}

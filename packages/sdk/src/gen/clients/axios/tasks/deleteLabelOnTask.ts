import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteLabelOnTaskMutationResponse,
	DeleteLabelOnTaskPathParams,
} from '../../../types/tasks/DeleteLabelOnTask';

/**
 * @summary Удалить метку на задаче
 * @link /api/tasks/:taskId/labels/:labelId
 */
export async function deleteLabelOnTask(
	labelId: DeleteLabelOnTaskPathParams['labelId'],
	taskId: DeleteLabelOnTaskPathParams['taskId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteLabelOnTaskMutationResponse>> {
	const res = await client<DeleteLabelOnTaskMutationResponse>({
		method: 'delete',
		url: `/api/tasks/${taskId}/labels/${labelId}`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	RejectTaskMutationRequest,
	RejectTaskMutationResponse,
	RejectTaskPathParams,
} from '../../../types/tasks/RejectTask';

/**
 * @summary Отклонить
 * @link /api/tasks/:id/reject
 */
export async function rejectTask(
	id: RejectTaskPathParams['id'],
	data: RejectTaskMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<RejectTaskMutationResponse>> {
	const res = await client<
		RejectTaskMutationResponse,
		RejectTaskMutationRequest
	>({ method: 'post', url: `/api/tasks/${id}/reject`, data, ...options });
	return res;
}

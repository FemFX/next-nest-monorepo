import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DelegateTaskMutationRequest,
	DelegateTaskMutationResponse,
	DelegateTaskPathParams,
} from '../../../types/tasks/DelegateTask';

/**
 * @summary Делегировать
 * @link /api/tasks/:id
 */
export async function delegateTask(
	id: DelegateTaskPathParams['id'],
	data: DelegateTaskMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DelegateTaskMutationResponse>> {
	const res = await client<
		DelegateTaskMutationResponse,
		DelegateTaskMutationRequest
	>({ method: 'post', url: `/api/tasks/${id}`, data, ...options });
	return res;
}

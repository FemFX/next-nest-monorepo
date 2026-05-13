import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateTaskMutationRequest,
	UpdateTaskMutationResponse,
	UpdateTaskPathParams,
} from '../../../types/tasks/UpdateTask';

/**
 * @summary Обновить
 * @link /api/tasks/:id
 */
export async function updateTask(
	id: UpdateTaskPathParams['id'],
	data?: UpdateTaskMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateTaskMutationResponse>> {
	const res = await client<
		UpdateTaskMutationResponse,
		UpdateTaskMutationRequest
	>({ method: 'patch', url: `/api/tasks/${id}`, data, ...options });
	return res;
}

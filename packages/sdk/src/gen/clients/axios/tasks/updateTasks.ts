import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateTasksMutationRequest,
	UpdateTasksMutationResponse,
} from '../../../types/tasks/UpdateTasks';

/**
 * @summary Обновить несколько
 * @link /api/tasks/bulk/update
 */
export async function updateTasks(
	data: UpdateTasksMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateTasksMutationResponse>> {
	const res = await client<
		UpdateTasksMutationResponse,
		UpdateTasksMutationRequest
	>({ method: 'patch', url: '/api/tasks/bulk/update', data, ...options });
	return res;
}

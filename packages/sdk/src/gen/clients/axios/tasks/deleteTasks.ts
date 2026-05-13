import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteTasksMutationRequest,
	DeleteTasksMutationResponse,
} from '../../../types/tasks/DeleteTasks';

/**
 * @summary Удалить несколько
 * @link /api/tasks/bulk
 */
export async function deleteTasks(
	data: DeleteTasksMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteTasksMutationResponse>> {
	const res = await client<
		DeleteTasksMutationResponse,
		DeleteTasksMutationRequest
	>({ method: 'delete', url: '/api/tasks/bulk', data, ...options });
	return res;
}

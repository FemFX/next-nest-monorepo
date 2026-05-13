import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderTasksMutationRequest,
	ReorderTasksMutationResponse,
} from '../../../types/tasks/ReorderTasks';

/**
 * @summary Отсортировать
 * @link /api/tasks/reorder
 */
export async function reorderTasks(
	data: ReorderTasksMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderTasksMutationResponse>> {
	const res = await client<
		ReorderTasksMutationResponse,
		ReorderTasksMutationRequest
	>({ method: 'patch', url: '/api/tasks/reorder', data, ...options });
	return res;
}

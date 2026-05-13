import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateTaskLabelMutationRequest,
	UpdateTaskLabelMutationResponse,
	UpdateTaskLabelPathParams,
} from '../../../types/taskLabels/UpdateTaskLabel';

/**
 * @summary Обновить
 * @link /api/task-labels/:id
 */
export async function updateTaskLabel(
	id: UpdateTaskLabelPathParams['id'],
	data?: UpdateTaskLabelMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateTaskLabelMutationResponse>> {
	const res = await client<
		UpdateTaskLabelMutationResponse,
		UpdateTaskLabelMutationRequest
	>({ method: 'patch', url: `/api/task-labels/${id}`, data, ...options });
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTaskLabelMutationRequest,
	CreateTaskLabelMutationResponse,
} from '../../../types/taskLabels/CreateTaskLabel';

/**
 * @summary Создать
 * @link /api/task-labels
 */
export async function createTaskLabel(
	data: CreateTaskLabelMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTaskLabelMutationResponse>> {
	const res = await client<
		CreateTaskLabelMutationResponse,
		CreateTaskLabelMutationRequest
	>({ method: 'post', url: '/api/task-labels', data, ...options });
	return res;
}

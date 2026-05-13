import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTaskMutationRequest,
	CreateTaskMutationResponse,
} from '../../../types/tasks/CreateTask';

/**
 * @summary Создать
 * @link /api/tasks
 */
export async function createTask(
	data: CreateTaskMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTaskMutationResponse>> {
	const res = await client<
		CreateTaskMutationResponse,
		CreateTaskMutationRequest
	>({ method: 'post', url: '/api/tasks', data, ...options });
	return res;
}

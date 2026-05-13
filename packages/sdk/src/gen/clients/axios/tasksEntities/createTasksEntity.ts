import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTasksEntityMutationRequest,
	CreateTasksEntityMutationResponse,
} from '../../../types/tasksEntities/CreateTasksEntity';

/**
 * @summary Создать несколько
 * @link /api/task-relations/bulk
 */
export async function createTasksEntity(
	data: CreateTasksEntityMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTasksEntityMutationResponse>> {
	const res = await client<
		CreateTasksEntityMutationResponse,
		CreateTasksEntityMutationRequest
	>({ method: 'post', url: '/api/task-relations/bulk', data, ...options });
	return res;
}

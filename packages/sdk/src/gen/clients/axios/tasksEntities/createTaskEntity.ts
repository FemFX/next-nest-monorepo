import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTaskEntityMutationResponse,
	CreateTaskEntityPathParams,
} from '../../../types/tasksEntities/CreateTaskEntity';

/**
 * @summary Создать
 * @link /api/tasks/:taskId/relations/:entityType/:entityId
 */
export async function createTaskEntity(
	entityId: CreateTaskEntityPathParams['entityId'],
	entityType: CreateTaskEntityPathParams['entityType'],
	taskId: CreateTaskEntityPathParams['taskId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTaskEntityMutationResponse>> {
	const res = await client<CreateTaskEntityMutationResponse>({
		method: 'post',
		url: `/api/tasks/${taskId}/relations/${entityType}/${entityId}`,
		...options,
	});
	return res;
}

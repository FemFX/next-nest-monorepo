import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteTaskEntityMutationResponse,
	DeleteTaskEntityPathParams,
} from '../../../types/tasksEntities/DeleteTaskEntity';

/**
 * @summary Удалить
 * @link /api/tasks/:taskId/relations/:entityType/:entityId
 */
export async function deleteTaskEntity(
	entityId: DeleteTaskEntityPathParams['entityId'],
	entityType: DeleteTaskEntityPathParams['entityType'],
	taskId: DeleteTaskEntityPathParams['taskId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteTaskEntityMutationResponse>> {
	const res = await client<DeleteTaskEntityMutationResponse>({
		method: 'delete',
		url: `/api/tasks/${taskId}/relations/${entityType}/${entityId}`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderTaskEntitiesMutationRequest,
	ReorderTaskEntitiesMutationResponse,
	ReorderTaskEntitiesPathParams,
} from '../../../types/tasksEntities/ReorderTaskEntities';

/**
 * @summary Сортировать
 * @link /api/task-relations/:entityType/:entityId/reorder
 */
export async function reorderTaskEntities(
	entityId: ReorderTaskEntitiesPathParams['entityId'],
	entityType: ReorderTaskEntitiesPathParams['entityType'],
	data?: ReorderTaskEntitiesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderTaskEntitiesMutationResponse>> {
	const res = await client<
		ReorderTaskEntitiesMutationResponse,
		ReorderTaskEntitiesMutationRequest
	>({
		method: 'post',
		url: `/api/task-relations/${entityType}/${entityId}/reorder`,
		data,
		...options,
	});
	return res;
}

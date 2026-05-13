import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteTaskLabelMutationResponse,
	DeleteTaskLabelPathParams,
} from '../../../types/taskLabels/DeleteTaskLabel';

/**
 * @summary Удалить
 * @link /api/task-labels/:id
 */
export async function deleteTaskLabel(
	id: DeleteTaskLabelPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteTaskLabelMutationResponse>> {
	const res = await client<DeleteTaskLabelMutationResponse>({
		method: 'delete',
		url: `/api/task-labels/${id}`,
		...options,
	});
	return res;
}

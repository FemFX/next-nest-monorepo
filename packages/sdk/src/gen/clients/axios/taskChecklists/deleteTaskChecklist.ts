import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteTaskChecklistMutationResponse,
	DeleteTaskChecklistPathParams,
} from '../../../types/taskChecklists/DeleteTaskChecklist';

/**
 * @summary Удалить
 * @link /api/task-checklists/:id
 */
export async function deleteTaskChecklist(
	id: DeleteTaskChecklistPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteTaskChecklistMutationResponse>> {
	const res = await client<DeleteTaskChecklistMutationResponse>({
		method: 'delete',
		url: `/api/task-checklists/${id}`,
		...options,
	});
	return res;
}

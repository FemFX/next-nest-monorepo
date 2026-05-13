import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteChecklistItemMutationResponse,
	DeleteChecklistItemPathParams,
} from '../../../types/taskChecklistItems/DeleteChecklistItem';

/**
 * @summary Удалить
 * @link /api/task-checklist-items/:id
 */
export async function deleteChecklistItem(
	id: DeleteChecklistItemPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteChecklistItemMutationResponse>> {
	const res = await client<DeleteChecklistItemMutationResponse>({
		method: 'delete',
		url: `/api/task-checklist-items/${id}`,
		...options,
	});
	return res;
}

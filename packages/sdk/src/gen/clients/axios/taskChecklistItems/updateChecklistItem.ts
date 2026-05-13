import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateChecklistItemMutationRequest,
	UpdateChecklistItemMutationResponse,
	UpdateChecklistItemPathParams,
} from '../../../types/taskChecklistItems/UpdateChecklistItem';

/**
 * @summary Обновить
 * @link /api/task-checklist-items/:id
 */
export async function updateChecklistItem(
	id: UpdateChecklistItemPathParams['id'],
	data?: UpdateChecklistItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateChecklistItemMutationResponse>> {
	const res = await client<
		UpdateChecklistItemMutationResponse,
		UpdateChecklistItemMutationRequest
	>({
		method: 'patch',
		url: `/api/task-checklist-items/${id}`,
		data,
		...options,
	});
	return res;
}

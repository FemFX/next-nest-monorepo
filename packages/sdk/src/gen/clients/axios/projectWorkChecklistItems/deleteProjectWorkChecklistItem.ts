import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectWorkChecklistItemMutationResponse,
	DeleteProjectWorkChecklistItemPathParams,
} from '../../../types/projectWorkChecklistItems/DeleteProjectWorkChecklistItem';

/**
 * @summary Удалить
 * @link /api/project-work-checklist-items/:id
 */
export async function deleteProjectWorkChecklistItem(
	id: DeleteProjectWorkChecklistItemPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectWorkChecklistItemMutationResponse>> {
	const res = await client<DeleteProjectWorkChecklistItemMutationResponse>({
		method: 'delete',
		url: `/api/project-work-checklist-items/${id}`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectWorkChecklistItemMutationRequest,
	UpdateProjectWorkChecklistItemMutationResponse,
	UpdateProjectWorkChecklistItemPathParams,
} from '../../../types/projectWorkChecklistItems/UpdateProjectWorkChecklistItem';

/**
 * @summary Обновить
 * @link /api/project-work-checklist-items/:id
 */
export async function updateProjectWorkChecklistItem(
	id: UpdateProjectWorkChecklistItemPathParams['id'],
	data?: UpdateProjectWorkChecklistItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectWorkChecklistItemMutationResponse>> {
	const res = await client<
		UpdateProjectWorkChecklistItemMutationResponse,
		UpdateProjectWorkChecklistItemMutationRequest
	>({
		method: 'patch',
		url: `/api/project-work-checklist-items/${id}`,
		data,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectStageChecklistItemMutationResponse,
	DeleteProjectStageChecklistItemPathParams,
} from '../../../types/projectStageChecklistItems/DeleteProjectStageChecklistItem';

/**
 * @summary Удалить
 * @link /api/project-stage-checklist-items/:id
 */
export async function deleteProjectStageChecklistItem(
	id: DeleteProjectStageChecklistItemPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectStageChecklistItemMutationResponse>> {
	const res = await client<DeleteProjectStageChecklistItemMutationResponse>({
		method: 'delete',
		url: `/api/project-stage-checklist-items/${id}`,
		...options,
	});
	return res;
}

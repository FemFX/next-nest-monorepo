import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectStageChecklistItemMutationRequest,
	UpdateProjectStageChecklistItemMutationResponse,
	UpdateProjectStageChecklistItemPathParams,
} from '../../../types/projectStageChecklistItems/UpdateProjectStageChecklistItem';

/**
 * @summary Обновить
 * @link /api/project-stage-checklist-items/:id
 */
export async function updateProjectStageChecklistItem(
	id: UpdateProjectStageChecklistItemPathParams['id'],
	data?: UpdateProjectStageChecklistItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectStageChecklistItemMutationResponse>> {
	const res = await client<
		UpdateProjectStageChecklistItemMutationResponse,
		UpdateProjectStageChecklistItemMutationRequest
	>({
		method: 'patch',
		url: `/api/project-stage-checklist-items/${id}`,
		data,
		...options,
	});
	return res;
}

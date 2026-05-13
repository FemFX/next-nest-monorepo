import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectStageChecklistItemMutationRequest,
	CreateProjectStageChecklistItemMutationResponse,
	CreateProjectStageChecklistItemPathParams,
} from '../../../types/projectStageChecklistItems/CreateProjectStageChecklistItem';

/**
 * @summary Создать
 * @link /api/project-stages/:stageId/checklist-items
 */
export async function createProjectStageChecklistItem(
	stageId: CreateProjectStageChecklistItemPathParams['stageId'],
	data: CreateProjectStageChecklistItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectStageChecklistItemMutationResponse>> {
	const res = await client<
		CreateProjectStageChecklistItemMutationResponse,
		CreateProjectStageChecklistItemMutationRequest
	>({
		method: 'post',
		url: `/api/project-stages/${stageId}/checklist-items`,
		data,
		...options,
	});
	return res;
}

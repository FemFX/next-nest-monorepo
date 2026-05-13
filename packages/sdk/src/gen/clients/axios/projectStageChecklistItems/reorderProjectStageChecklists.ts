import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderProjectStageChecklistsMutationRequest,
	ReorderProjectStageChecklistsMutationResponse,
} from '../../../types/projectStageChecklistItems/ReorderProjectStageChecklists';

/**
 * @summary Сортировать
 * @link /api/project-stage-checklist-items/reorder/bulk
 */
export async function reorderProjectStageChecklists(
	data?: ReorderProjectStageChecklistsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderProjectStageChecklistsMutationResponse>> {
	const res = await client<
		ReorderProjectStageChecklistsMutationResponse,
		ReorderProjectStageChecklistsMutationRequest
	>({
		method: 'patch',
		url: '/api/project-stage-checklist-items/reorder/bulk',
		data,
		...options,
	});
	return res;
}

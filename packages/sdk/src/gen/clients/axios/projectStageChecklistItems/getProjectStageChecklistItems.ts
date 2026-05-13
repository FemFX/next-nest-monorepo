import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectStageChecklistItemsPathParams,
	GetProjectStageChecklistItemsQueryResponse,
} from '../../../types/projectStageChecklistItems/GetProjectStageChecklistItems';

/**
 * @summary Список
 * @link /api/project-stages/:stageId/checklist-items
 */
export async function getProjectStageChecklistItems(
	stageId: GetProjectStageChecklistItemsPathParams['stageId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectStageChecklistItemsQueryResponse>> {
	const res = await client<GetProjectStageChecklistItemsQueryResponse>({
		method: 'get',
		url: `/api/project-stages/${stageId}/checklist-items`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectWorkChecklistItemsPathParams,
	GetProjectWorkChecklistItemsQueryResponse,
} from '../../../types/projectWorkChecklistItems/GetProjectWorkChecklistItems';

/**
 * @summary Список
 * @link /api/project-works/:workId/checklist-items
 */
export async function getProjectWorkChecklistItems(
	workId: GetProjectWorkChecklistItemsPathParams['workId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectWorkChecklistItemsQueryResponse>> {
	const res = await client<GetProjectWorkChecklistItemsQueryResponse>({
		method: 'get',
		url: `/api/project-works/${workId}/checklist-items`,
		...options,
	});
	return res;
}

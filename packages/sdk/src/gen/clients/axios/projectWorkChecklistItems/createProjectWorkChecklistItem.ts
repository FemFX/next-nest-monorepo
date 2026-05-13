import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectWorkChecklistItemMutationRequest,
	CreateProjectWorkChecklistItemMutationResponse,
	CreateProjectWorkChecklistItemPathParams,
} from '../../../types/projectWorkChecklistItems/CreateProjectWorkChecklistItem';

/**
 * @summary Создать
 * @link /api/project-works/:workId/checklist-items
 */
export async function createProjectWorkChecklistItem(
	workId: CreateProjectWorkChecklistItemPathParams['workId'],
	data: CreateProjectWorkChecklistItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectWorkChecklistItemMutationResponse>> {
	const res = await client<
		CreateProjectWorkChecklistItemMutationResponse,
		CreateProjectWorkChecklistItemMutationRequest
	>({
		method: 'post',
		url: `/api/project-works/${workId}/checklist-items`,
		data,
		...options,
	});
	return res;
}

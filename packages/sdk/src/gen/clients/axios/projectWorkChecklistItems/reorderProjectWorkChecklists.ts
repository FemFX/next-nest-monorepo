import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderProjectWorkChecklistsMutationRequest,
	ReorderProjectWorkChecklistsMutationResponse,
} from '../../../types/projectWorkChecklistItems/ReorderProjectWorkChecklists';

/**
 * @summary Сортировать
 * @link /api/project-work-checklist-items/reorder/bulk
 */
export async function reorderProjectWorkChecklists(
	data?: ReorderProjectWorkChecklistsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderProjectWorkChecklistsMutationResponse>> {
	const res = await client<
		ReorderProjectWorkChecklistsMutationResponse,
		ReorderProjectWorkChecklistsMutationRequest
	>({
		method: 'patch',
		url: '/api/project-work-checklist-items/reorder/bulk',
		data,
		...options,
	});
	return res;
}

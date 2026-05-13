import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateChecklistItemMutationRequest,
	CreateChecklistItemMutationResponse,
	CreateChecklistItemPathParams,
} from '../../../types/taskChecklistItems/CreateChecklistItem';

/**
 * @summary Создать
 * @link /api/task-checklists/:checklistId/items
 */
export async function createChecklistItem(
	checklistId: CreateChecklistItemPathParams['checklistId'],
	data: CreateChecklistItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateChecklistItemMutationResponse>> {
	const res = await client<
		CreateChecklistItemMutationResponse,
		CreateChecklistItemMutationRequest
	>({
		method: 'post',
		url: `/api/task-checklists/${checklistId}/items`,
		data,
		...options,
	});
	return res;
}

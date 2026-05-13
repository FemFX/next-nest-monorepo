import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateWorkActItemMutationRequest,
	UpdateWorkActItemMutationResponse,
	UpdateWorkActItemPathParams,
} from '../../../types/workActItems/UpdateWorkActItem';

/**
 * @summary Обновить
 * @link /api/work-act-items/:id
 */
export async function updateWorkActItem(
	id: UpdateWorkActItemPathParams['id'],
	data?: UpdateWorkActItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateWorkActItemMutationResponse>> {
	const res = await client<
		UpdateWorkActItemMutationResponse,
		UpdateWorkActItemMutationRequest
	>({ method: 'patch', url: `/api/work-act-items/${id}`, data, ...options });
	return res;
}

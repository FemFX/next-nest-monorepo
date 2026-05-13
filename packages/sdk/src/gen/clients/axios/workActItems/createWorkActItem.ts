import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateWorkActItemMutationRequest,
	CreateWorkActItemMutationResponse,
	CreateWorkActItemPathParams,
} from '../../../types/workActItems/CreateWorkActItem';

/**
 * @summary Создать
 * @link /api/work-acts/:id/items
 */
export async function createWorkActItem(
	id: CreateWorkActItemPathParams['id'],
	data: CreateWorkActItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateWorkActItemMutationResponse>> {
	const res = await client<
		CreateWorkActItemMutationResponse,
		CreateWorkActItemMutationRequest
	>({ method: 'post', url: `/api/work-acts/${id}/items`, data, ...options });
	return res;
}

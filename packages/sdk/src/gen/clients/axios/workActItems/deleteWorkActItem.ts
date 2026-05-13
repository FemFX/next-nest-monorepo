import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteWorkActItemMutationResponse,
	DeleteWorkActItemPathParams,
} from '../../../types/workActItems/DeleteWorkActItem';

/**
 * @summary Удалить
 * @link /api/work-act-items/:id
 */
export async function deleteWorkActItem(
	id: DeleteWorkActItemPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteWorkActItemMutationResponse>> {
	const res = await client<DeleteWorkActItemMutationResponse>({
		method: 'delete',
		url: `/api/work-act-items/${id}`,
		...options,
	});
	return res;
}

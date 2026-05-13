import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteWorkMutationResponse,
	DeleteWorkPathParams,
} from '../../../types/works/DeleteWork';

/**
 * @summary Удалить
 * @link /api/works/:id
 */
export async function deleteWork(
	id: DeleteWorkPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteWorkMutationResponse>> {
	const res = await client<DeleteWorkMutationResponse>({
		method: 'delete',
		url: `/api/works/${id}`,
		...options,
	});
	return res;
}

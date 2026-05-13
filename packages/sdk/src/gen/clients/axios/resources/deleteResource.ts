import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteResourceMutationResponse,
	DeleteResourcePathParams,
} from '../../../types/resources/DeleteResource';

/**
 * @summary Удалить
 * @link /api/resources/:id
 */
export async function deleteResource(
	id: DeleteResourcePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteResourceMutationResponse>> {
	const res = await client<DeleteResourceMutationResponse>({
		method: 'delete',
		url: `/api/resources/${id}`,
		...options,
	});
	return res;
}

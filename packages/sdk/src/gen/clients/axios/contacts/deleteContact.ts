import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteContactMutationResponse,
	DeleteContactPathParams,
} from '../../../types/contacts/DeleteContact';

/**
 * @summary Удалить
 * @link /api/contacts/:id
 */
export async function deleteContact(
	id: DeleteContactPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteContactMutationResponse>> {
	const res = await client<DeleteContactMutationResponse>({
		method: 'delete',
		url: `/api/contacts/${id}`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetContactPathParams,
	GetContactQueryResponse,
} from '../../../types/contacts/GetContact';

/**
 * @summary Найти
 * @link /api/contacts/:id
 */
export async function getContact(
	id: GetContactPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetContactQueryResponse>> {
	const res = await client<GetContactQueryResponse>({
		method: 'get',
		url: `/api/contacts/${id}`,
		...options,
	});
	return res;
}

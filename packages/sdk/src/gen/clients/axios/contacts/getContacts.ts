import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetContactsQueryResponse } from '../../../types/contacts/GetContacts';

/**
 * @summary Список
 * @link /api/contacts
 */
export async function getContacts(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetContactsQueryResponse>> {
	const res = await client<GetContactsQueryResponse>({
		method: 'get',
		url: '/api/contacts',
		...options,
	});
	return res;
}

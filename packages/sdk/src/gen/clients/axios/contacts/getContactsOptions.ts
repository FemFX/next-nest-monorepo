import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetContactsOptionsQueryParams,
	GetContactsOptionsQueryResponse,
} from '../../../types/contacts/GetContactsOptions';

/**
 * @summary Опции
 * @link /api/contacts/options
 */
export async function getContactsOptions(
	params?: GetContactsOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetContactsOptionsQueryResponse>> {
	const res = await client<GetContactsOptionsQueryResponse>({
		method: 'get',
		url: '/api/contacts/options',
		params,
		...options,
	});
	return res;
}

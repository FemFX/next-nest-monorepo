import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetAttachmentsQueryParams,
	GetAttachmentsQueryResponse,
} from '../../../types/attachments/GetAttachments';

/**
 * @summary Список
 * @link /api/attachments
 */
export async function getAttachments(
	params?: GetAttachmentsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetAttachmentsQueryResponse>> {
	const res = await client<GetAttachmentsQueryResponse>({
		method: 'get',
		url: '/api/attachments',
		params,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetAttachmentPathParams,
	GetAttachmentQueryResponse,
} from '../../../types/attachments/GetAttachment';

/**
 * @summary Найти
 * @link /api/attachments/:id
 */
export async function getAttachment(
	id: GetAttachmentPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetAttachmentQueryResponse>> {
	const res = await client<GetAttachmentQueryResponse>({
		method: 'get',
		url: `/api/attachments/${id}`,
		...options,
	});
	return res;
}

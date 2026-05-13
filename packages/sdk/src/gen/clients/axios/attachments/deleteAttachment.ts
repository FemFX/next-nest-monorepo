import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteAttachmentMutationResponse,
	DeleteAttachmentPathParams,
} from '../../../types/attachments/DeleteAttachment';

/**
 * @summary Удалить
 * @link /api/attachments/:id
 */
export async function deleteAttachment(
	id: DeleteAttachmentPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteAttachmentMutationResponse>> {
	const res = await client<DeleteAttachmentMutationResponse>({
		method: 'delete',
		url: `/api/attachments/${id}`,
		...options,
	});
	return res;
}

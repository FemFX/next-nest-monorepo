import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateAttachmentMutationRequest,
	UpdateAttachmentMutationResponse,
	UpdateAttachmentPathParams,
} from '../../../types/attachments/UpdateAttachment';

/**
 * @summary Обновить
 * @link /api/attachments/:id
 */
export async function updateAttachment(
	id: UpdateAttachmentPathParams['id'],
	data?: UpdateAttachmentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateAttachmentMutationResponse>> {
	const res = await client<
		UpdateAttachmentMutationResponse,
		UpdateAttachmentMutationRequest
	>({ method: 'patch', url: `/api/attachments/${id}`, data, ...options });
	return res;
}

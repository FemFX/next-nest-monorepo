import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateAttachmentMutationRequest,
	CreateAttachmentMutationResponse,
} from '../../../types/attachments/CreateAttachment';

/**
 * @summary Создать
 * @link /api/attachments
 */
export async function createAttachment(
	data: CreateAttachmentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateAttachmentMutationResponse>> {
	const res = await client<
		CreateAttachmentMutationResponse,
		CreateAttachmentMutationRequest
	>({ method: 'post', url: '/api/attachments', data, ...options });
	return res;
}

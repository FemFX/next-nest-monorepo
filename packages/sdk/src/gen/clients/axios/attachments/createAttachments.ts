import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateAttachmentsMutationRequest,
	CreateAttachmentsMutationResponse,
} from '../../../types/attachments/CreateAttachments';

/**
 * @summary Создать несколько
 * @link /api/attachments/bulk
 */
export async function createAttachments(
	data: CreateAttachmentsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateAttachmentsMutationResponse>> {
	const res = await client<
		CreateAttachmentsMutationResponse,
		CreateAttachmentsMutationRequest
	>({ method: 'post', url: '/api/attachments/bulk', data, ...options });
	return res;
}

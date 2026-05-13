import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateFilesMutationRequest,
	UpdateFilesMutationResponse,
} from '../../../types/files/UpdateFiles';

/**
 * @summary Обновить несколько
 * @link /api/files/bulk
 */
export async function updateFiles(
	data: UpdateFilesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateFilesMutationResponse>> {
	const res = await client<
		UpdateFilesMutationResponse,
		UpdateFilesMutationRequest
	>({ method: 'patch', url: '/api/files/bulk', data, ...options });
	return res;
}

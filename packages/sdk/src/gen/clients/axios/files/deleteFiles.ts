import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteFilesMutationRequest,
	DeleteFilesMutationResponse,
} from '../../../types/files/DeleteFiles';

/**
 * @summary Удалить несколько
 * @link /api/files/bulk
 */
export async function deleteFiles(
	data: DeleteFilesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteFilesMutationResponse>> {
	const res = await client<
		DeleteFilesMutationResponse,
		DeleteFilesMutationRequest
	>({ method: 'delete', url: '/api/files/bulk', data, ...options });
	return res;
}

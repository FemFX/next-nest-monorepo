import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateFilesMutationRequest,
	CreateFilesMutationResponse,
} from '../../../types/files/CreateFiles';

/**
 * @summary Создать несколько
 * @link /api/files/bulk
 */
export async function createFiles(
	data?: CreateFilesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateFilesMutationResponse>> {
	const res = await client<
		CreateFilesMutationResponse,
		CreateFilesMutationRequest
	>({ method: 'post', url: '/api/files/bulk', data, ...options });
	return res;
}

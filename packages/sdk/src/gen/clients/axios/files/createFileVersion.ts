import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateFileVersionMutationRequest,
	CreateFileVersionMutationResponse,
	CreateFileVersionPathParams,
} from '../../../types/files/CreateFileVersion';

/**
 * @summary Создать версию
 * @link /api/files/:id/version
 */
export async function createFileVersion(
	id: CreateFileVersionPathParams['id'],
	data: CreateFileVersionMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateFileVersionMutationResponse>> {
	const res = await client<
		CreateFileVersionMutationResponse,
		CreateFileVersionMutationRequest
	>({ method: 'post', url: `/api/files/${id}/version`, data, ...options });
	return res;
}

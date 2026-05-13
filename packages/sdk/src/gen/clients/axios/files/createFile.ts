import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateFileMutationRequest,
	CreateFileMutationResponse,
} from '../../../types/files/CreateFile';

/**
 * @summary Создать
 * @link /api/files
 */
export async function createFile(
	data: CreateFileMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateFileMutationResponse>> {
	const res = await client<
		CreateFileMutationResponse,
		CreateFileMutationRequest
	>({ method: 'post', url: '/api/files', data, ...options });
	return res;
}

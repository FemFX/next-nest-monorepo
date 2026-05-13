import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateFolderMutationRequest,
	CreateFolderMutationResponse,
} from '../../../types/folders/CreateFolder';

/**
 * @summary Создать
 * @link /api/folders
 */
export async function createFolder(
	data: CreateFolderMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateFolderMutationResponse>> {
	const res = await client<
		CreateFolderMutationResponse,
		CreateFolderMutationRequest
	>({ method: 'post', url: '/api/folders', data, ...options });
	return res;
}

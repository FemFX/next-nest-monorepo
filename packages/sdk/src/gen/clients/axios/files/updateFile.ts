import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateFileMutationRequest,
	UpdateFileMutationResponse,
	UpdateFilePathParams,
} from '../../../types/files/UpdateFile';

/**
 * @summary Обновить
 * @link /api/files/:id
 */
export async function updateFile(
	id: UpdateFilePathParams['id'],
	data?: UpdateFileMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateFileMutationResponse>> {
	const res = await client<
		UpdateFileMutationResponse,
		UpdateFileMutationRequest
	>({ method: 'patch', url: `/api/files/${id}`, data, ...options });
	return res;
}

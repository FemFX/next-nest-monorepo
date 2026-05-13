import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteFileMutationResponse,
	DeleteFilePathParams,
} from '../../../types/files/DeleteFile';

/**
 * @summary Удалить
 * @link /api/files/:id
 */
export async function deleteFile(
	id: DeleteFilePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteFileMutationResponse>> {
	const res = await client<DeleteFileMutationResponse>({
		method: 'delete',
		url: `/api/files/${id}`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CopyFileMutationRequest,
	CopyFileMutationResponse,
	CopyFilePathParams,
} from '../../../types/files/CopyFile';

/**
 * @summary Копировать
 * @link /api/files/:id/copy
 */
export async function copyFile(
	id: CopyFilePathParams['id'],
	data: CopyFileMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CopyFileMutationResponse>> {
	const res = await client<CopyFileMutationResponse, CopyFileMutationRequest>({
		method: 'post',
		url: `/api/files/${id}/copy`,
		data,
		...options,
	});
	return res;
}

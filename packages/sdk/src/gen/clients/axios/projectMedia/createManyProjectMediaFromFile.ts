import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateManyProjectMediaFromFileMutationRequest,
	CreateManyProjectMediaFromFileMutationResponse,
} from '../../../types/projectMedia/CreateManyProjectMediaFromFile';

/**
 * @summary Создать
 * @link /api/project-media-files/fromFile-bulk
 */
export async function createManyProjectMediaFromFile(
	data: CreateManyProjectMediaFromFileMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateManyProjectMediaFromFileMutationResponse>> {
	const res = await client<
		CreateManyProjectMediaFromFileMutationResponse,
		CreateManyProjectMediaFromFileMutationRequest
	>({
		method: 'post',
		url: '/api/project-media-files/fromFile-bulk',
		data,
		...options,
	});
	return res;
}

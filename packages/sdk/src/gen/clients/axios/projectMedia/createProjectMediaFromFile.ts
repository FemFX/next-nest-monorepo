import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectMediaFromFileMutationRequest,
	CreateProjectMediaFromFileMutationResponse,
	CreateProjectMediaFromFilePathParams,
} from '../../../types/projectMedia/CreateProjectMediaFromFile';

/**
 * @summary Создать
 * @link /api/project-media-files/fromFile/:fileId/create
 */
export async function createProjectMediaFromFile(
	fileId: CreateProjectMediaFromFilePathParams['fileId'],
	data?: CreateProjectMediaFromFileMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectMediaFromFileMutationResponse>> {
	const res = await client<
		CreateProjectMediaFromFileMutationResponse,
		CreateProjectMediaFromFileMutationRequest
	>({
		method: 'post',
		url: `/api/project-media-files/fromFile/${fileId}/create`,
		data,
		...options,
	});
	return res;
}

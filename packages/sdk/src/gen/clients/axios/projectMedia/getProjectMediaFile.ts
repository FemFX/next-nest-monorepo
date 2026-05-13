import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectMediaFilePathParams,
	GetProjectMediaFileQueryResponse,
} from '../../../types/projectMedia/GetProjectMediaFile';

/**
 * @summary Список
 * @link /api/project-media-files/:entityType/:entityId/file/:fileId
 */
export async function getProjectMediaFile(
	fileId: GetProjectMediaFilePathParams['fileId'],
	entityId: GetProjectMediaFilePathParams['entityId'],
	entityType: GetProjectMediaFilePathParams['entityType'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectMediaFileQueryResponse>> {
	const res = await client<GetProjectMediaFileQueryResponse>({
		method: 'get',
		url: `/api/project-media-files/${entityType}/${entityId}/file/${fileId}`,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectDocumentationFilesPathParams,
	GetProjectDocumentationFilesQueryResponse,
} from '../../../types/projectDocumentationFiles/GetProjectDocumentationFiles';

/**
 * @summary Список
 * @link /api/projects/:projectId/project-documentation
 */
export async function getProjectDocumentationFiles(
	projectId: GetProjectDocumentationFilesPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectDocumentationFilesQueryResponse>> {
	const res = await client<GetProjectDocumentationFilesQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/project-documentation`,
		...options,
	});
	return res;
}

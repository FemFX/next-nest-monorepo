import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectDocumentationFileMutationRequest,
	CreateProjectDocumentationFileMutationResponse,
	CreateProjectDocumentationFilePathParams,
} from '../../../types/projectDocumentationFiles/CreateProjectDocumentationFile';

/**
 * @summary Создать
 * @link /api/projects/:projectId/project-documentation
 */
export async function createProjectDocumentationFile(
	projectId: CreateProjectDocumentationFilePathParams['projectId'],
	data: CreateProjectDocumentationFileMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectDocumentationFileMutationResponse>> {
	const res = await client<
		CreateProjectDocumentationFileMutationResponse,
		CreateProjectDocumentationFileMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/project-documentation`,
		data,
		...options,
	});
	return res;
}

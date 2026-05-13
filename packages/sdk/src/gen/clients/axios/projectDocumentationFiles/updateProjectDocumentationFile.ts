import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectDocumentationFileMutationRequest,
	UpdateProjectDocumentationFileMutationResponse,
	UpdateProjectDocumentationFilePathParams,
} from '../../../types/projectDocumentationFiles/UpdateProjectDocumentationFile';

/**
 * @summary Обновить
 * @link /api/project-documentation/:id
 */
export async function updateProjectDocumentationFile(
	id: UpdateProjectDocumentationFilePathParams['id'],
	data?: UpdateProjectDocumentationFileMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectDocumentationFileMutationResponse>> {
	const res = await client<
		UpdateProjectDocumentationFileMutationResponse,
		UpdateProjectDocumentationFileMutationRequest
	>({
		method: 'patch',
		url: `/api/project-documentation/${id}`,
		data,
		...options,
	});
	return res;
}

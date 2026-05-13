import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectDocumentationFileMutationResponse,
	DeleteProjectDocumentationFilePathParams,
} from '../../../types/projectDocumentationFiles/DeleteProjectDocumentationFile';

/**
 * @summary Удалить
 * @link /api/project-documentation/:id
 */
export async function deleteProjectDocumentationFile(
	id: DeleteProjectDocumentationFilePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectDocumentationFileMutationResponse>> {
	const res = await client<DeleteProjectDocumentationFileMutationResponse>({
		method: 'delete',
		url: `/api/project-documentation/${id}`,
		...options,
	});
	return res;
}

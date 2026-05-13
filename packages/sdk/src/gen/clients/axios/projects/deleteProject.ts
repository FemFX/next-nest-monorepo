import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectMutationResponse,
	DeleteProjectPathParams,
} from '../../../types/projects/DeleteProject';

/**
 * @summary Удалить
 * @link /api/projects/:id
 */
export async function deleteProject(
	id: DeleteProjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectMutationResponse>> {
	const res = await client<DeleteProjectMutationResponse>({
		method: 'delete',
		url: `/api/projects/${id}`,
		...options,
	});
	return res;
}

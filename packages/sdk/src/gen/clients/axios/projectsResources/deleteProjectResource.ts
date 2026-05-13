import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectResourceMutationResponse,
	DeleteProjectResourcePathParams,
} from '../../../types/projectsResources/DeleteProjectResource';

/**
 * @summary Удалить
 * @link /api/project-resources/:id
 */
export async function deleteProjectResource(
	id: DeleteProjectResourcePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectResourceMutationResponse>> {
	const res = await client<DeleteProjectResourceMutationResponse>({
		method: 'delete',
		url: `/api/project-resources/${id}`,
		...options,
	});
	return res;
}

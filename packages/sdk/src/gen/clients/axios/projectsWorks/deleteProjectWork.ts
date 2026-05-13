import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectWorkMutationResponse,
	DeleteProjectWorkPathParams,
} from '../../../types/projectsWorks/DeleteProjectWork';

/**
 * @summary Удалить
 * @link /api/project-works/:id
 */
export async function deleteProjectWork(
	id: DeleteProjectWorkPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectWorkMutationResponse>> {
	const res = await client<DeleteProjectWorkMutationResponse>({
		method: 'delete',
		url: `/api/project-works/${id}`,
		...options,
	});
	return res;
}

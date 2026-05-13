import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectWorkDependencyMutationRequest,
	DeleteProjectWorkDependencyMutationResponse,
	DeleteProjectWorkDependencyPathParams,
} from '../../../types/projectsWorks/DeleteProjectWorkDependency';

/**
 * @summary Удалить связь
 * @link /api/project-works/:id/unlink
 */
export async function deleteProjectWorkDependency(
	id: DeleteProjectWorkDependencyPathParams['id'],
	data: DeleteProjectWorkDependencyMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectWorkDependencyMutationResponse>> {
	const res = await client<
		DeleteProjectWorkDependencyMutationResponse,
		DeleteProjectWorkDependencyMutationRequest
	>({
		method: 'delete',
		url: `/api/project-works/${id}/unlink`,
		data,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectWorkMutationRequest,
	UpdateProjectWorkMutationResponse,
	UpdateProjectWorkPathParams,
} from '../../../types/projectsWorks/UpdateProjectWork';

/**
 * @summary Обновить
 * @link /api/project-works/:id
 */
export async function updateProjectWork(
	id: UpdateProjectWorkPathParams['id'],
	data?: UpdateProjectWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectWorkMutationResponse>> {
	const res = await client<
		UpdateProjectWorkMutationResponse,
		UpdateProjectWorkMutationRequest
	>({ method: 'patch', url: `/api/project-works/${id}`, data, ...options });
	return res;
}

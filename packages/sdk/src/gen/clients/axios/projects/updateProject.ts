import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectMutationRequest,
	UpdateProjectMutationResponse,
	UpdateProjectPathParams,
} from '../../../types/projects/UpdateProject';

/**
 * @summary Обновить
 * @link /api/projects/:id
 */
export async function updateProject(
	id: UpdateProjectPathParams['id'],
	data?: UpdateProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectMutationResponse>> {
	const res = await client<
		UpdateProjectMutationResponse,
		UpdateProjectMutationRequest
	>({ method: 'patch', url: `/api/projects/${id}`, data, ...options });
	return res;
}

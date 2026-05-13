import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectResourceMutationRequest,
	UpdateProjectResourceMutationResponse,
	UpdateProjectResourcePathParams,
} from '../../../types/projectsResources/UpdateProjectResource';

/**
 * @summary Обновить
 * @link /api/project-resources/:id
 */
export async function updateProjectResource(
	id: UpdateProjectResourcePathParams['id'],
	data?: UpdateProjectResourceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectResourceMutationResponse>> {
	const res = await client<
		UpdateProjectResourceMutationResponse,
		UpdateProjectResourceMutationRequest
	>({ method: 'patch', url: `/api/project-resources/${id}`, data, ...options });
	return res;
}

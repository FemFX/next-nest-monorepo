import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectStageMutationRequest,
	UpdateProjectStageMutationResponse,
	UpdateProjectStagePathParams,
} from '../../../types/projectsStages/UpdateProjectStage';

/**
 * @summary Обновить
 * @link /api/project-stages/:id
 */
export async function updateProjectStage(
	id: UpdateProjectStagePathParams['id'],
	data?: UpdateProjectStageMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectStageMutationResponse>> {
	const res = await client<
		UpdateProjectStageMutationResponse,
		UpdateProjectStageMutationRequest
	>({ method: 'patch', url: `/api/project-stages/${id}`, data, ...options });
	return res;
}

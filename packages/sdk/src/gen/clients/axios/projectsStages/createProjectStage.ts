import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectStageMutationRequest,
	CreateProjectStageMutationResponse,
	CreateProjectStagePathParams,
} from '../../../types/projectsStages/CreateProjectStage';

/**
 * @summary Создать
 * @link /api/project/:projectId/stages
 */
export async function createProjectStage(
	projectId: CreateProjectStagePathParams['projectId'],
	data: CreateProjectStageMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectStageMutationResponse>> {
	const res = await client<
		CreateProjectStageMutationResponse,
		CreateProjectStageMutationRequest
	>({
		method: 'post',
		url: `/api/project/${projectId}/stages`,
		data,
		...options,
	});
	return res;
}

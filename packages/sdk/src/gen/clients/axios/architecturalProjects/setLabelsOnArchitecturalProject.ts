import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SetLabelsOnArchitecturalProjectMutationRequest,
	SetLabelsOnArchitecturalProjectMutationResponse,
	SetLabelsOnArchitecturalProjectPathParams,
} from '../../../types/architecturalProjects/SetLabelsOnArchitecturalProject';

/**
 * @summary Установить метки на проекте
 * @link /api/architectural-projects/:projectId/labels
 */
export async function setLabelsOnArchitecturalProject(
	projectId: SetLabelsOnArchitecturalProjectPathParams['projectId'],
	data: SetLabelsOnArchitecturalProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SetLabelsOnArchitecturalProjectMutationResponse>> {
	const res = await client<
		SetLabelsOnArchitecturalProjectMutationResponse,
		SetLabelsOnArchitecturalProjectMutationRequest
	>({
		method: 'put',
		url: `/api/architectural-projects/${projectId}/labels`,
		data,
		...options,
	});
	return res;
}

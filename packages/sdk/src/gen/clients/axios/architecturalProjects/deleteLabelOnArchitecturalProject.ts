import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteLabelOnArchitecturalProjectMutationResponse,
	DeleteLabelOnArchitecturalProjectPathParams,
} from '../../../types/architecturalProjects/DeleteLabelOnArchitecturalProject';

/**
 * @summary Удалить метку на проекте
 * @link /api/architectural-projects/:projectId/labels/:labelId
 */
export async function deleteLabelOnArchitecturalProject(
	labelId: DeleteLabelOnArchitecturalProjectPathParams['labelId'],
	projectId: DeleteLabelOnArchitecturalProjectPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteLabelOnArchitecturalProjectMutationResponse>> {
	const res = await client<DeleteLabelOnArchitecturalProjectMutationResponse>({
		method: 'delete',
		url: `/api/architectural-projects/${projectId}/labels/${labelId}`,
		...options,
	});
	return res;
}

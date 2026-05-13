import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteLabelOnProjectMutationResponse,
	DeleteLabelOnProjectPathParams,
} from '../../../types/projects/DeleteLabelOnProject';

/**
 * @summary Удалить метку на проекте
 * @link /api/projects/:projectId/labels/:labelId
 */
export async function deleteLabelOnProject(
	labelId: DeleteLabelOnProjectPathParams['labelId'],
	projectId: DeleteLabelOnProjectPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteLabelOnProjectMutationResponse>> {
	const res = await client<DeleteLabelOnProjectMutationResponse>({
		method: 'delete',
		url: `/api/projects/${projectId}/labels/${labelId}`,
		...options,
	});
	return res;
}

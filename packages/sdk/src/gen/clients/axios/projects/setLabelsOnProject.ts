import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SetLabelsOnProjectMutationRequest,
	SetLabelsOnProjectMutationResponse,
	SetLabelsOnProjectPathParams,
} from '../../../types/projects/SetLabelsOnProject';

/**
 * @summary Установить метки на проекте
 * @link /api/projects/:projectId/labels
 */
export async function setLabelsOnProject(
	projectId: SetLabelsOnProjectPathParams['projectId'],
	data: SetLabelsOnProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SetLabelsOnProjectMutationResponse>> {
	const res = await client<
		SetLabelsOnProjectMutationResponse,
		SetLabelsOnProjectMutationRequest
	>({
		method: 'put',
		url: `/api/projects/${projectId}/labels`,
		data,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetLabelsOnArchitecturalProjectPathParams,
	GetLabelsOnArchitecturalProjectQueryResponse,
} from '../../../types/architecturalProjects/GetLabelsOnArchitecturalProject';

/**
 * @summary Список
 * @link /api/architectural-projects/:projectId/labels
 */
export async function getLabelsOnArchitecturalProject(
	projectId: GetLabelsOnArchitecturalProjectPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetLabelsOnArchitecturalProjectQueryResponse>> {
	const res = await client<GetLabelsOnArchitecturalProjectQueryResponse>({
		method: 'get',
		url: `/api/architectural-projects/${projectId}/labels`,
		...options,
	});
	return res;
}

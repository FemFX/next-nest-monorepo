import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetLabelsOnProjectPathParams,
	GetLabelsOnProjectQueryResponse,
} from '../../../types/projects/GetLabelsOnProject';

/**
 * @summary Список
 * @link /api/projects/:projectId/labels
 */
export async function getLabelsOnProject(
	projectId: GetLabelsOnProjectPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetLabelsOnProjectQueryResponse>> {
	const res = await client<GetLabelsOnProjectQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/labels`,
		...options,
	});
	return res;
}

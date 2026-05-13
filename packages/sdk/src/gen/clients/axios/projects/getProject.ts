import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectPathParams,
	GetProjectQueryResponse,
} from '../../../types/projects/GetProject';

/**
 * @summary Найти
 * @link /api/projects/:id
 */
export async function getProject(
	id: GetProjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectQueryResponse>> {
	const res = await client<GetProjectQueryResponse>({
		method: 'get',
		url: `/api/projects/${id}`,
		...options,
	});
	return res;
}

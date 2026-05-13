import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectResourcePathParams,
	GetProjectResourceQueryResponse,
} from '../../../types/projectsResources/GetProjectResource';

/**
 * @summary Найти
 * @link /api/project-resources/:id
 */
export async function getProjectResource(
	id: GetProjectResourcePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectResourceQueryResponse>> {
	const res = await client<GetProjectResourceQueryResponse>({
		method: 'get',
		url: `/api/project-resources/${id}`,
		...options,
	});
	return res;
}

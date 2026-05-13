import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectWorkPathParams,
	GetProjectWorkQueryResponse,
} from '../../../types/projectsWorks/GetProjectWork';

/**
 * @summary Найти
 * @link /api/project-works/:id
 */
export async function getProjectWork(
	id: GetProjectWorkPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectWorkQueryResponse>> {
	const res = await client<GetProjectWorkQueryResponse>({
		method: 'get',
		url: `/api/project-works/${id}`,
		...options,
	});
	return res;
}

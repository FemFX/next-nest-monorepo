import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetArchitecturalProjectPathParams,
	GetArchitecturalProjectQueryResponse,
} from '../../../types/architecturalProjects/GetArchitecturalProject';

/**
 * @summary Найти
 * @link /api/architectural-projects/:id
 */
export async function getArchitecturalProject(
	id: GetArchitecturalProjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetArchitecturalProjectQueryResponse>> {
	const res = await client<GetArchitecturalProjectQueryResponse>({
		method: 'get',
		url: `/api/architectural-projects/${id}`,
		...options,
	});
	return res;
}

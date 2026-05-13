import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectSpecificationLinePathParams,
	GetProjectSpecificationLineQueryResponse,
} from '../../../types/projectSpecificationLines/GetProjectSpecificationLine';

/**
 * @summary Поиск
 * @link /api/projects/:projectId/specification-lines/:id
 */
export async function getProjectSpecificationLine(
	id: GetProjectSpecificationLinePathParams['id'],
	projectId: GetProjectSpecificationLinePathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectSpecificationLineQueryResponse>> {
	const res = await client<GetProjectSpecificationLineQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/specification-lines/${id}`,
		...options,
	});
	return res;
}

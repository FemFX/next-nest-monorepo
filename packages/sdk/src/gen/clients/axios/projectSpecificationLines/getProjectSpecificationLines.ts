import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectSpecificationLinesPathParams,
	GetProjectSpecificationLinesQueryResponse,
} from '../../../types/projectSpecificationLines/GetProjectSpecificationLines';

/**
 * @summary Список
 * @link /api/projects/:projectId/specification-lines
 */
export async function getProjectSpecificationLines(
	projectId: GetProjectSpecificationLinesPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectSpecificationLinesQueryResponse>> {
	const res = await client<GetProjectSpecificationLinesQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/specification-lines`,
		...options,
	});
	return res;
}

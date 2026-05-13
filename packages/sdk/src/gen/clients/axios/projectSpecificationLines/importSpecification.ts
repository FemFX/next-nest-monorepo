import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ImportSpecificationMutationResponse,
	ImportSpecificationPathParams,
	ImportSpecificationQueryParams,
} from '../../../types/projectSpecificationLines/ImportSpecification';

/**
 * @summary Импортировать
 * @link /api/projects/:projectId/specification-lines/import
 */
export async function importSpecification(
	projectId: ImportSpecificationPathParams['projectId'],
	params?: ImportSpecificationQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ImportSpecificationMutationResponse>> {
	const res = await client<ImportSpecificationMutationResponse>({
		method: 'post',
		url: `/api/projects/${projectId}/specification-lines/import`,
		params,
		...options,
	});
	return res;
}

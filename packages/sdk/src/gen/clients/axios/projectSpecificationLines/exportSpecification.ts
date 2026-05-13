import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ExportSpecificationMutationResponse,
	ExportSpecificationPathParams,
} from '../../../types/projectSpecificationLines/ExportSpecification';

/**
 * @summary Экспортировать
 * @link /api/projects/:projectId/specification-lines/export
 */
export async function exportSpecification(
	projectId: ExportSpecificationPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ExportSpecificationMutationResponse>> {
	const res = await client<ExportSpecificationMutationResponse>({
		method: 'post',
		url: `/api/projects/${projectId}/specification-lines/export`,
		...options,
	});
	return res;
}

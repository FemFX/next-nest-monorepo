import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderProjectSpecificationLinesMutationRequest,
	ReorderProjectSpecificationLinesMutationResponse,
	ReorderProjectSpecificationLinesPathParams,
} from '../../../types/projectSpecificationLines/ReorderProjectSpecificationLines';

/**
 * @summary Сортировать
 * @link /api/projects/:projectId/specification-lines/reorder
 */
export async function reorderProjectSpecificationLines(
	projectId: ReorderProjectSpecificationLinesPathParams['projectId'],
	data?: ReorderProjectSpecificationLinesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderProjectSpecificationLinesMutationResponse>> {
	const res = await client<
		ReorderProjectSpecificationLinesMutationResponse,
		ReorderProjectSpecificationLinesMutationRequest
	>({
		method: 'patch',
		url: `/api/projects/${projectId}/specification-lines/reorder`,
		data,
		...options,
	});
	return res;
}

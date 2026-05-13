import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	HandleProjectSpecificationLinesMutationRequest,
	HandleProjectSpecificationLinesMutationResponse,
	HandleProjectSpecificationLinesPathParams,
} from '../../../types/projectSpecificationLines/HandleProjectSpecificationLines';

/**
 * @summary Редактировать несколько
 * @link /api/projects/:projectId/specification-lines/bulk
 */
export async function handleProjectSpecificationLines(
	projectId: HandleProjectSpecificationLinesPathParams['projectId'],
	data: HandleProjectSpecificationLinesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<HandleProjectSpecificationLinesMutationResponse>> {
	const res = await client<
		HandleProjectSpecificationLinesMutationResponse,
		HandleProjectSpecificationLinesMutationRequest
	>({
		method: 'patch',
		url: `/api/projects/${projectId}/specification-lines/bulk`,
		data,
		...options,
	});
	return res;
}

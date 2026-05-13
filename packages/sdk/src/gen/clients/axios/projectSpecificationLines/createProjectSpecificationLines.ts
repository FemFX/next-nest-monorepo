import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectSpecificationLinesMutationRequest,
	CreateProjectSpecificationLinesMutationResponse,
	CreateProjectSpecificationLinesPathParams,
} from '../../../types/projectSpecificationLines/CreateProjectSpecificationLines';

/**
 * @summary Создать несколько
 * @link /api/projects/:projectId/specification-lines/bulk
 */
export async function createProjectSpecificationLines(
	projectId: CreateProjectSpecificationLinesPathParams['projectId'],
	data: CreateProjectSpecificationLinesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectSpecificationLinesMutationResponse>> {
	const res = await client<
		CreateProjectSpecificationLinesMutationResponse,
		CreateProjectSpecificationLinesMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/specification-lines/bulk`,
		data,
		...options,
	});
	return res;
}

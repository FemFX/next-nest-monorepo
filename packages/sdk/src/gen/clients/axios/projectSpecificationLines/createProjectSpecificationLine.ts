import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectSpecificationLineMutationRequest,
	CreateProjectSpecificationLineMutationResponse,
	CreateProjectSpecificationLinePathParams,
} from '../../../types/projectSpecificationLines/CreateProjectSpecificationLine';

/**
 * @summary Создать
 * @link /api/projects/:projectId/specification-lines
 */
export async function createProjectSpecificationLine(
	projectId: CreateProjectSpecificationLinePathParams['projectId'],
	data: CreateProjectSpecificationLineMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectSpecificationLineMutationResponse>> {
	const res = await client<
		CreateProjectSpecificationLineMutationResponse,
		CreateProjectSpecificationLineMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/specification-lines`,
		data,
		...options,
	});
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectSpecificationLineMutationRequest,
	UpdateProjectSpecificationLineMutationResponse,
	UpdateProjectSpecificationLinePathParams,
} from '../../../types/projectSpecificationLines/UpdateProjectSpecificationLine';

/**
 * @summary Обновить
 * @link /api/project-specification-lines/:id
 */
export async function updateProjectSpecificationLine(
	id: UpdateProjectSpecificationLinePathParams['id'],
	data?: UpdateProjectSpecificationLineMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectSpecificationLineMutationResponse>> {
	const res = await client<
		UpdateProjectSpecificationLineMutationResponse,
		UpdateProjectSpecificationLineMutationRequest
	>({
		method: 'patch',
		url: `/api/project-specification-lines/${id}`,
		data,
		...options,
	});
	return res;
}

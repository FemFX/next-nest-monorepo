import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectSpecificationSectionMutationRequest,
	UpdateProjectSpecificationSectionMutationResponse,
	UpdateProjectSpecificationSectionPathParams,
} from '../../../types/projectSpecificationSections/UpdateProjectSpecificationSection';

/**
 * @summary Обновить
 * @link /api/project-specification-sections/:id
 */
export async function updateProjectSpecificationSection(
	id: UpdateProjectSpecificationSectionPathParams['id'],
	data?: UpdateProjectSpecificationSectionMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectSpecificationSectionMutationResponse>> {
	const res = await client<
		UpdateProjectSpecificationSectionMutationResponse,
		UpdateProjectSpecificationSectionMutationRequest
	>({
		method: 'patch',
		url: `/api/project-specification-sections/${id}`,
		data,
		...options,
	});
	return res;
}

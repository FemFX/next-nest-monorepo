import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectSpecificationSectionMutationRequest,
	CreateProjectSpecificationSectionMutationResponse,
	CreateProjectSpecificationSectionPathParams,
} from '../../../types/projectSpecificationSections/CreateProjectSpecificationSection';

/**
 * @summary Создать
 * @link /api/projects/:projectId/specification-sections
 */
export async function createProjectSpecificationSection(
	projectId: CreateProjectSpecificationSectionPathParams['projectId'],
	data: CreateProjectSpecificationSectionMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectSpecificationSectionMutationResponse>> {
	const res = await client<
		CreateProjectSpecificationSectionMutationResponse,
		CreateProjectSpecificationSectionMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/specification-sections`,
		data,
		...options,
	});
	return res;
}

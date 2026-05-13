import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectSpecificationSectionsMutationRequest,
	CreateProjectSpecificationSectionsMutationResponse,
	CreateProjectSpecificationSectionsPathParams,
} from '../../../types/projectSpecificationSections/CreateProjectSpecificationSections';

/**
 * @summary Создать несколько
 * @link /api/projects/:projectId/specification-sections/bulk
 */
export async function createProjectSpecificationSections(
	projectId: CreateProjectSpecificationSectionsPathParams['projectId'],
	data: CreateProjectSpecificationSectionsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectSpecificationSectionsMutationResponse>> {
	const res = await client<
		CreateProjectSpecificationSectionsMutationResponse,
		CreateProjectSpecificationSectionsMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/specification-sections/bulk`,
		data,
		...options,
	});
	return res;
}

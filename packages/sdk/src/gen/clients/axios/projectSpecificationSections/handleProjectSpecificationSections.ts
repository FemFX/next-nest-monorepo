import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	HandleProjectSpecificationSectionsMutationRequest,
	HandleProjectSpecificationSectionsMutationResponse,
	HandleProjectSpecificationSectionsPathParams,
} from '../../../types/projectSpecificationSections/HandleProjectSpecificationSections';

/**
 * @summary Редактировать несколько
 * @link /api/projects/:projectId/specification-sections/bulk
 */
export async function handleProjectSpecificationSections(
	projectId: HandleProjectSpecificationSectionsPathParams['projectId'],
	data: HandleProjectSpecificationSectionsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<HandleProjectSpecificationSectionsMutationResponse>> {
	const res = await client<
		HandleProjectSpecificationSectionsMutationResponse,
		HandleProjectSpecificationSectionsMutationRequest
	>({
		method: 'patch',
		url: `/api/projects/${projectId}/specification-sections/bulk`,
		data,
		...options,
	});
	return res;
}

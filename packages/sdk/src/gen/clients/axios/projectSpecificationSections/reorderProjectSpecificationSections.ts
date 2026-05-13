import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderProjectSpecificationSectionsMutationRequest,
	ReorderProjectSpecificationSectionsMutationResponse,
	ReorderProjectSpecificationSectionsPathParams,
} from '../../../types/projectSpecificationSections/ReorderProjectSpecificationSections';

/**
 * @summary Сортировать
 * @link /api/projects/:projectId/specification-sections/reorder
 */
export async function reorderProjectSpecificationSections(
	projectId: ReorderProjectSpecificationSectionsPathParams['projectId'],
	data?: ReorderProjectSpecificationSectionsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<ReorderProjectSpecificationSectionsMutationResponse>
> {
	const res = await client<
		ReorderProjectSpecificationSectionsMutationResponse,
		ReorderProjectSpecificationSectionsMutationRequest
	>({
		method: 'patch',
		url: `/api/projects/${projectId}/specification-sections/reorder`,
		data,
		...options,
	});
	return res;
}

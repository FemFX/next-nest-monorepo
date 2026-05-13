import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectSpecificationSectionMutationResponse,
	DeleteProjectSpecificationSectionPathParams,
} from '../../../types/projectSpecificationSections/DeleteProjectSpecificationSection';

/**
 * @summary Удалить
 * @link /api/project-specification-sections/:id
 */
export async function deleteProjectSpecificationSection(
	id: DeleteProjectSpecificationSectionPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectSpecificationSectionMutationResponse>> {
	const res = await client<DeleteProjectSpecificationSectionMutationResponse>({
		method: 'delete',
		url: `/api/project-specification-sections/${id}`,
		...options,
	});
	return res;
}

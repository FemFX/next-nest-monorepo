import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteCompanyLegalEntityMutationResponse,
	DeleteCompanyLegalEntityPathParams,
} from '../../../types/legalEntities/DeleteCompanyLegalEntity';

/**
 * @description Удаление юридического лица компании.
 * @summary Удалить
 * @link /api/legal-entities/:id
 */
export async function deleteCompanyLegalEntity(
	id: DeleteCompanyLegalEntityPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteCompanyLegalEntityMutationResponse>> {
	const res = await client<DeleteCompanyLegalEntityMutationResponse>({
		method: 'delete',
		url: `/api/legal-entities/${id}`,
		...options,
	});
	return res;
}

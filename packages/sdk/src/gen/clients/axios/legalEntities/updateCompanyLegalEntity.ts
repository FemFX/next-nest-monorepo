import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateCompanyLegalEntityMutationRequest,
	UpdateCompanyLegalEntityMutationResponse,
	UpdateCompanyLegalEntityPathParams,
} from '../../../types/legalEntities/UpdateCompanyLegalEntity';

/**
 * @description Обновление существующего юридического лица компании.
 * @summary Обновить
 * @link /api/legal-entities/:id
 */
export async function updateCompanyLegalEntity(
	id: UpdateCompanyLegalEntityPathParams['id'],
	data?: UpdateCompanyLegalEntityMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateCompanyLegalEntityMutationResponse>> {
	const res = await client<
		UpdateCompanyLegalEntityMutationResponse,
		UpdateCompanyLegalEntityMutationRequest
	>({ method: 'patch', url: `/api/legal-entities/${id}`, data, ...options });
	return res;
}

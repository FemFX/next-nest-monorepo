import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateCompanyLegalEntityMutationRequest,
	CreateCompanyLegalEntityMutationResponse,
} from '../../../types/legalEntities/CreateCompanyLegalEntity';

/**
 * @description Создание нового юридического лица компании.
 * @summary Создать
 * @link /api/legal-entities
 */
export async function createCompanyLegalEntity(
	data: CreateCompanyLegalEntityMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateCompanyLegalEntityMutationResponse>> {
	const res = await client<
		CreateCompanyLegalEntityMutationResponse,
		CreateCompanyLegalEntityMutationRequest
	>({ method: 'post', url: '/api/legal-entities', data, ...options });
	return res;
}

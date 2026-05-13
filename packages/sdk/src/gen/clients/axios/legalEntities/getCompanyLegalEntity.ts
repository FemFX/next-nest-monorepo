import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCompanyLegalEntityPathParams,
	GetCompanyLegalEntityQueryResponse,
} from '../../../types/legalEntities/GetCompanyLegalEntity';

/**
 * @description Поиск конкретное юридическое лицо компании по идентификатору.
 * @summary Найти
 * @link /api/legal-entities/:id
 */
export async function getCompanyLegalEntity(
	id: GetCompanyLegalEntityPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCompanyLegalEntityQueryResponse>> {
	const res = await client<GetCompanyLegalEntityQueryResponse>({
		method: 'get',
		url: `/api/legal-entities/${id}`,
		...options,
	});
	return res;
}

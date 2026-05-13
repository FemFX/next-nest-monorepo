import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetCompanyLegalEntitiesQueryResponse } from '../../../types/legalEntities/GetCompanyLegalEntities';

/**
 * @description Получение списка юридических лиц компании.
 * @summary Список
 * @link /api/legal-entities
 */
export async function getCompanyLegalEntities(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCompanyLegalEntitiesQueryResponse>> {
	const res = await client<GetCompanyLegalEntitiesQueryResponse>({
		method: 'get',
		url: '/api/legal-entities',
		...options,
	});
	return res;
}

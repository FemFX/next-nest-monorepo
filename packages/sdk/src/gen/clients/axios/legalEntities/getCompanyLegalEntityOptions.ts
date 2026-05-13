import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetCompanyLegalEntityOptionsQueryResponse } from '../../../types/legalEntities/GetCompanyLegalEntityOptions';

/**
 * @description Получение юридических лиц компании в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/legal-entities/options
 */
export async function getCompanyLegalEntityOptions(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCompanyLegalEntityOptionsQueryResponse>> {
	const res = await client<GetCompanyLegalEntityOptionsQueryResponse>({
		method: 'get',
		url: '/api/legal-entities/options',
		...options,
	});
	return res;
}

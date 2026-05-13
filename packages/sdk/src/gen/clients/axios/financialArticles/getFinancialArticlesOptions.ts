import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFinancialArticlesOptionsQueryParams,
	GetFinancialArticlesOptionsQueryResponse,
} from '../../../types/financialArticles/GetFinancialArticlesOptions';

/**
 * @description Получение финансовых статей в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/financial-articles/options
 */
export async function getFinancialArticlesOptions(
	params?: GetFinancialArticlesOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFinancialArticlesOptionsQueryResponse>> {
	const res = await client<GetFinancialArticlesOptionsQueryResponse>({
		method: 'get',
		url: '/api/financial-articles/options',
		params,
		...options,
	});
	return res;
}

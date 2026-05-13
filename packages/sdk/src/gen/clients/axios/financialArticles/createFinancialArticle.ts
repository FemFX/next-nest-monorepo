import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateFinancialArticleMutationRequest,
	CreateFinancialArticleMutationResponse,
} from '../../../types/financialArticles/CreateFinancialArticle';

/**
 * @description Создание новой финансовой статьи.
 * @summary Создать
 * @link /api/financial-articles
 */
export async function createFinancialArticle(
	data: CreateFinancialArticleMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateFinancialArticleMutationResponse>> {
	const res = await client<
		CreateFinancialArticleMutationResponse,
		CreateFinancialArticleMutationRequest
	>({ method: 'post', url: '/api/financial-articles', data, ...options });
	return res;
}

import type { OptionsItemEntity } from '../OptionsItemEntity';
import type { TransactionType } from '../TransactionType';

export type GetFinancialArticlesOptionsQueryParams = {
	/**
	 * @type string | undefined
	 */
	type?: TransactionType;
};
export type GetFinancialArticlesOptions200 = OptionsItemEntity[];
export type GetFinancialArticlesOptionsQueryResponse = OptionsItemEntity[];
export type GetFinancialArticlesOptionsQuery = {
	Response: GetFinancialArticlesOptionsQueryResponse;
	QueryParams: GetFinancialArticlesOptionsQueryParams;
};

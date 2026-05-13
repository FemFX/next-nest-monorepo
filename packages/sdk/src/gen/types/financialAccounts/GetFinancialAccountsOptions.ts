import type { GetFinancialAccountsOptionsResponse } from '../GetFinancialAccountsOptionsResponse';

export type GetFinancialAccountsOptionsQueryParams = {
	/**
	 * @type array | undefined
	 */
	types?: string[];
};
export type GetFinancialAccountsOptions200 =
	GetFinancialAccountsOptionsResponse;
export type GetFinancialAccountsOptionsQueryResponse =
	GetFinancialAccountsOptionsResponse;
export type GetFinancialAccountsOptionsQuery = {
	Response: GetFinancialAccountsOptionsQueryResponse;
	QueryParams: GetFinancialAccountsOptionsQueryParams;
};

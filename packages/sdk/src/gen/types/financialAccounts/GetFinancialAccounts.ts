import type { FinancialAccountEntity } from '../FinancialAccountEntity';
import type { FinancialAccountType } from '../FinancialAccountType';

export type GetFinancialAccountsQueryParams = {
	/**
	 * @type string | undefined
	 */
	type?: FinancialAccountType;
};
export type GetFinancialAccounts200 = FinancialAccountEntity[];
export type GetFinancialAccountsQueryResponse = FinancialAccountEntity[];
export type GetFinancialAccountsQuery = {
	Response: GetFinancialAccountsQueryResponse;
	QueryParams: GetFinancialAccountsQueryParams;
};

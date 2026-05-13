import type { FinancialAccountEntity } from '../FinancialAccountEntity';

export type GetFinancialAccountPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetFinancialAccount200 = FinancialAccountEntity;
export type GetFinancialAccountQueryResponse = FinancialAccountEntity;
export type GetFinancialAccountQuery = {
	Response: GetFinancialAccountQueryResponse;
	PathParams: GetFinancialAccountPathParams;
};

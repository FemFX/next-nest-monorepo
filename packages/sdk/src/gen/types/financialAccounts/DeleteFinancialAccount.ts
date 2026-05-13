import type { FinancialAccountEntity } from '../FinancialAccountEntity';

export type DeleteFinancialAccountPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteFinancialAccount200 = FinancialAccountEntity;
export type DeleteFinancialAccountMutationResponse = FinancialAccountEntity;
export type DeleteFinancialAccountMutation = {
	Response: DeleteFinancialAccountMutationResponse;
	PathParams: DeleteFinancialAccountPathParams;
};

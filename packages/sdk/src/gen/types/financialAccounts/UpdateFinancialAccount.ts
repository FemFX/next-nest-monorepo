import type { FinancialAccountEntity } from '../FinancialAccountEntity';
import type { UpdateFinancialAccountDto } from '../UpdateFinancialAccountDto';

export type UpdateFinancialAccountPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateFinancialAccount200 = FinancialAccountEntity;
export type UpdateFinancialAccountMutationRequest = UpdateFinancialAccountDto;
export type UpdateFinancialAccountMutationResponse = FinancialAccountEntity;
export type UpdateFinancialAccountMutation = {
	Response: UpdateFinancialAccountMutationResponse;
	Request: UpdateFinancialAccountMutationRequest;
	PathParams: UpdateFinancialAccountPathParams;
};

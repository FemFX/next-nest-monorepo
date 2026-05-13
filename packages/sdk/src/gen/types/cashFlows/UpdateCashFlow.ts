import type { CashFlowEntity } from '../CashFlowEntity';
import type { UpdateCashFlowDto } from '../UpdateCashFlowDto';

export type UpdateCashFlowPathParams = {
	/**
	 * @description Уникальный идентификатор записи о ДДС
	 * @type number
	 */
	id: number;
};
export type UpdateCashFlow200 = CashFlowEntity;
export type UpdateCashFlowMutationRequest = UpdateCashFlowDto;
export type UpdateCashFlowMutationResponse = CashFlowEntity;
export type UpdateCashFlowMutation = {
	Response: UpdateCashFlowMutationResponse;
	Request: UpdateCashFlowMutationRequest;
	PathParams: UpdateCashFlowPathParams;
};

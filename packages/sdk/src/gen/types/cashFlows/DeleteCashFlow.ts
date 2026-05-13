import type { CashFlowEntity } from '../CashFlowEntity';

export type DeleteCashFlowPathParams = {
	/**
	 * @description Уникальный идентификатор записи о ДДС
	 * @type number
	 */
	id: number;
};
export type DeleteCashFlow200 = CashFlowEntity;
export type DeleteCashFlowMutationResponse = CashFlowEntity;
export type DeleteCashFlowMutation = {
	Response: DeleteCashFlowMutationResponse;
	PathParams: DeleteCashFlowPathParams;
};

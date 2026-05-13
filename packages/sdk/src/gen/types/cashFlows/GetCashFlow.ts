import type { CashFlowEntity } from '../CashFlowEntity';

export type GetCashFlowPathParams = {
	/**
	 * @description Уникальный идентификатор записи о ДДС
	 * @type number
	 */
	id: number;
};
export type GetCashFlow200 = CashFlowEntity;
export type GetCashFlowQueryResponse = CashFlowEntity;
export type GetCashFlowQuery = {
	Response: GetCashFlowQueryResponse;
	PathParams: GetCashFlowPathParams;
};

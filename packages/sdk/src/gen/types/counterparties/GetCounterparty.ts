import type { CounterpartyEntity } from '../CounterpartyEntity';

export type GetCounterpartyPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetCounterparty200 = CounterpartyEntity;
export type GetCounterpartyQueryResponse = CounterpartyEntity;
export type GetCounterpartyQuery = {
	Response: GetCounterpartyQueryResponse;
	PathParams: GetCounterpartyPathParams;
};

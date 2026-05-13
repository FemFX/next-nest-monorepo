import type { CounterpartyEntity } from '../CounterpartyEntity';

export type DeleteCounterpartyPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteCounterparty200 = CounterpartyEntity;
export type DeleteCounterpartyMutationResponse = CounterpartyEntity;
export type DeleteCounterpartyMutation = {
	Response: DeleteCounterpartyMutationResponse;
	PathParams: DeleteCounterpartyPathParams;
};

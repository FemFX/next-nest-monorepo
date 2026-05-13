import type { CounterpartyEntity } from '../CounterpartyEntity';
import type { UpdateCounterpartyDto } from '../UpdateCounterpartyDto';

export type UpdateCounterpartyPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateCounterparty200 = CounterpartyEntity;
export type UpdateCounterpartyMutationRequest = UpdateCounterpartyDto;
export type UpdateCounterpartyMutationResponse = CounterpartyEntity;
export type UpdateCounterpartyMutation = {
	Response: UpdateCounterpartyMutationResponse;
	Request: UpdateCounterpartyMutationRequest;
	PathParams: UpdateCounterpartyPathParams;
};

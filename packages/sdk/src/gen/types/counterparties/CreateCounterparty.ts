import type { CounterpartyEntity } from '../CounterpartyEntity';
import type { CreateCounterpartyDto } from '../CreateCounterpartyDto';

export type CreateCounterparty200 = CounterpartyEntity;
export type CreateCounterpartyMutationRequest = CreateCounterpartyDto;
export type CreateCounterpartyMutationResponse = CounterpartyEntity;
export type CreateCounterpartyMutation = {
	Response: CreateCounterpartyMutationResponse;
	Request: CreateCounterpartyMutationRequest;
};

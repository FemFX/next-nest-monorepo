import type { CreateServiceDto } from '../CreateServiceDto';
import type { ServiceEntity } from '../ServiceEntity';

export type CreateService201 = ServiceEntity;
export type CreateServiceMutationRequest = CreateServiceDto;
export type CreateServiceMutationResponse = ServiceEntity;
export type CreateServiceMutation = {
	Response: CreateServiceMutationResponse;
	Request: CreateServiceMutationRequest;
};

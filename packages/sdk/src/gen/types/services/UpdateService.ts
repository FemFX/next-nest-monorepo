import type { ServiceEntity } from '../ServiceEntity';
import type { UpdateServiceDto } from '../UpdateServiceDto';

export type UpdateServicePathParams = {
	/**
	 * @description Уникальный идентификатор сервиса
	 * @type number
	 */
	id: number;
};
export type UpdateService200 = ServiceEntity;
export type UpdateServiceMutationRequest = UpdateServiceDto;
export type UpdateServiceMutationResponse = ServiceEntity;
export type UpdateServiceMutation = {
	Response: UpdateServiceMutationResponse;
	Request: UpdateServiceMutationRequest;
	PathParams: UpdateServicePathParams;
};

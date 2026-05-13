import type { ServiceEntity } from '../ServiceEntity';

export type DeleteServicePathParams = {
	/**
	 * @description Уникальный идентификатор сервиса
	 * @type number
	 */
	id: number;
};
export type DeleteService200 = ServiceEntity;
export type DeleteServiceMutationResponse = ServiceEntity;
export type DeleteServiceMutation = {
	Response: DeleteServiceMutationResponse;
	PathParams: DeleteServicePathParams;
};

import type { ServiceEntity } from '../ServiceEntity';

export type GetServicePathParams = {
	/**
	 * @description Уникальный идентификатор сервиса
	 * @type number
	 */
	id: number;
};
export type GetService200 = ServiceEntity;
export type GetServiceQueryResponse = ServiceEntity;
export type GetServiceQuery = {
	Response: GetServiceQueryResponse;
	PathParams: GetServicePathParams;
};

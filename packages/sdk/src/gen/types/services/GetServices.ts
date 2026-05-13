import type { ServiceEntity } from '../ServiceEntity';

export type GetServices200 = ServiceEntity[];
export type GetServicesQueryResponse = ServiceEntity[];
export type GetServicesQuery = {
	Response: GetServicesQueryResponse;
};

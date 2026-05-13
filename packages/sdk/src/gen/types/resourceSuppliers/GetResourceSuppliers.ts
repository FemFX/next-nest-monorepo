import type { GetResourceSuppliersResponse } from '../GetResourceSuppliersResponse';

export type GetResourceSuppliersPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	resourceId: number;
};
export type GetResourceSuppliers200 = GetResourceSuppliersResponse;
export type GetResourceSuppliersQueryResponse = GetResourceSuppliersResponse;
export type GetResourceSuppliersQuery = {
	Response: GetResourceSuppliersQueryResponse;
	PathParams: GetResourceSuppliersPathParams;
};

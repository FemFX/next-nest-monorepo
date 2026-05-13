import type { SupplierOnResourceEntity } from '../SupplierOnResourceEntity';

export type GetResourceSupplierPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	supplierId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	resourceId: number;
};
export type GetResourceSupplier200 = SupplierOnResourceEntity;
export type GetResourceSupplierQueryResponse = SupplierOnResourceEntity;
export type GetResourceSupplierQuery = {
	Response: GetResourceSupplierQueryResponse;
	PathParams: GetResourceSupplierPathParams;
};

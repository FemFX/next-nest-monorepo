import type { SupplierOnResourceEntity } from '../SupplierOnResourceEntity';

export type DeleteResourceSupplierPathParams = {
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
export type DeleteResourceSupplier200 = SupplierOnResourceEntity;
export type DeleteResourceSupplierMutationResponse = SupplierOnResourceEntity;
export type DeleteResourceSupplierMutation = {
	Response: DeleteResourceSupplierMutationResponse;
	PathParams: DeleteResourceSupplierPathParams;
};

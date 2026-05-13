import type { SupplierOnResourceEntity } from '../SupplierOnResourceEntity';
import type { UpdateSupplierOnResourceDto } from '../UpdateSupplierOnResourceDto';

export type UpdateResourceSupplierPathParams = {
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
export type UpdateResourceSupplier200 = SupplierOnResourceEntity;
export type UpdateResourceSupplierMutationRequest = UpdateSupplierOnResourceDto;
export type UpdateResourceSupplierMutationResponse = SupplierOnResourceEntity;
export type UpdateResourceSupplierMutation = {
	Response: UpdateResourceSupplierMutationResponse;
	Request: UpdateResourceSupplierMutationRequest;
	PathParams: UpdateResourceSupplierPathParams;
};

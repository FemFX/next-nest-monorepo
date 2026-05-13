import type { CreateSupplierOnResourceDto } from '../CreateSupplierOnResourceDto';
import type { SupplierOnResourceEntity } from '../SupplierOnResourceEntity';

export type CreateResourceSupplierPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	resourceId: number;
};
export type CreateResourceSupplier200 = SupplierOnResourceEntity;
export type CreateResourceSupplierMutationRequest = CreateSupplierOnResourceDto;
export type CreateResourceSupplierMutationResponse = SupplierOnResourceEntity;
export type CreateResourceSupplierMutation = {
	Response: CreateResourceSupplierMutationResponse;
	Request: CreateResourceSupplierMutationRequest;
	PathParams: CreateResourceSupplierPathParams;
};

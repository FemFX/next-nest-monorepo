import type { StorageObjectEntity } from '../StorageObjectEntity';

export type ExportSpecificationPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type ExportSpecification200 = StorageObjectEntity;
export type ExportSpecificationMutationResponse = StorageObjectEntity;
export type ExportSpecificationMutation = {
	Response: ExportSpecificationMutationResponse;
	PathParams: ExportSpecificationPathParams;
};

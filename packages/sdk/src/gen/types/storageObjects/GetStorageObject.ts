import type { StorageObjectEntity } from '../StorageObjectEntity';

export type GetStorageObjectPathParams = {
	/**
	 * @type string
	 */
	id: string;
};
export type GetStorageObject200 = StorageObjectEntity;
export type GetStorageObjectQueryResponse = StorageObjectEntity;
export type GetStorageObjectQuery = {
	Response: GetStorageObjectQueryResponse;
	PathParams: GetStorageObjectPathParams;
};

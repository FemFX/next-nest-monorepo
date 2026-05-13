import type { StorageObjectEntity } from '../StorageObjectEntity';

export type GetStorageObjectBySha256PathParams = {
	/**
	 * @type string
	 */
	hash: string;
};
export type GetStorageObjectBySha256200 = StorageObjectEntity;
export type GetStorageObjectBySha256QueryResponse = StorageObjectEntity;
export type GetStorageObjectBySha256Query = {
	Response: GetStorageObjectBySha256QueryResponse;
	PathParams: GetStorageObjectBySha256PathParams;
};

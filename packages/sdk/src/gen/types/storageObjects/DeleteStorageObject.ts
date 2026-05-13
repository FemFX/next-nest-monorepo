import type { StorageObjectEntity } from '../StorageObjectEntity';

export type DeleteStorageObjectPathParams = {
	/**
	 * @type string
	 */
	id: string;
};
export type DeleteStorageObject200 = StorageObjectEntity;
export type DeleteStorageObjectMutationResponse = StorageObjectEntity;
export type DeleteStorageObjectMutation = {
	Response: DeleteStorageObjectMutationResponse;
	PathParams: DeleteStorageObjectPathParams;
};

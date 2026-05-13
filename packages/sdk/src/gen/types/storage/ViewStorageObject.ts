import type { ViewStorageObjectResponse } from '../ViewStorageObjectResponse';

export type ViewStorageObjectPathParams = {
	/**
	 * @type string
	 */
	id: string;
};
export type ViewStorageObject200 = ViewStorageObjectResponse;
export type ViewStorageObjectQueryResponse = ViewStorageObjectResponse;
export type ViewStorageObjectQuery = {
	Response: ViewStorageObjectQueryResponse;
	PathParams: ViewStorageObjectPathParams;
};

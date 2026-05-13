import type { GetStorageItemsResponse } from '../GetStorageItemsResponse';

export type GetStorageItemsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	folderId?: number;
};
export type GetStorageItems200 = GetStorageItemsResponse;
export type GetStorageItemsQueryResponse = GetStorageItemsResponse;
export type GetStorageItemsQuery = {
	Response: GetStorageItemsQueryResponse;
	QueryParams: GetStorageItemsQueryParams;
};

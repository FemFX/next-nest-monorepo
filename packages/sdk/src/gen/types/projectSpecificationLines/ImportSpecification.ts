export type ImportSpecificationPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type ImportSpecificationQueryParams = {
	/**
	 * @type string | undefined
	 */
	storageObjectId?: string;
};
export type ImportSpecification200 = unknown;
export type ImportSpecificationMutationResponse = unknown;
export type ImportSpecificationMutation = {
	Response: ImportSpecificationMutationResponse;
	PathParams: ImportSpecificationPathParams;
	QueryParams: ImportSpecificationQueryParams;
};

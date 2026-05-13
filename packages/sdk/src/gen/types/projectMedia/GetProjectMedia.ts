import type { GetProjectMediaResponse } from '../GetProjectMediaResponse';
import type { PathMediableEntity } from '../PathMediableEntity';

export type GetProjectMediaQueryParams = {
	/**
	 * @type boolean | undefined
	 */
	stageWithWorks?: boolean;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	entityId?: number;
	/**
	 * @type string | undefined
	 */
	entityType?: PathMediableEntity;
};
export type GetProjectMedia200 = GetProjectMediaResponse;
export type GetProjectMediaQueryResponse = GetProjectMediaResponse;
export type GetProjectMediaQuery = {
	Response: GetProjectMediaQueryResponse;
	QueryParams: GetProjectMediaQueryParams;
};

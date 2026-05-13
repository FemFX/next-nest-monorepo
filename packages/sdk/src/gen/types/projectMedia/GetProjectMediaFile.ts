import type { PathMediableEntity } from '../PathMediableEntity';
import type { ProjectMediaEntity } from '../ProjectMediaEntity';

export type GetProjectMediaFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	fileId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	entityId: number;
	/**
	 * @type string
	 */
	entityType: PathMediableEntity;
};
export type GetProjectMediaFile200 = ProjectMediaEntity;
export type GetProjectMediaFileQueryResponse = ProjectMediaEntity;
export type GetProjectMediaFileQuery = {
	Response: GetProjectMediaFileQueryResponse;
	PathParams: GetProjectMediaFilePathParams;
};

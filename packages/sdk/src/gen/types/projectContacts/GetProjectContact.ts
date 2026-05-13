import type { ProjectContactEntity } from '../ProjectContactEntity';

export type GetProjectContactPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	contactId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectContact200 = ProjectContactEntity;
export type GetProjectContactQueryResponse = ProjectContactEntity;
export type GetProjectContactQuery = {
	Response: GetProjectContactQueryResponse;
	PathParams: GetProjectContactPathParams;
};

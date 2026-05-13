import type { ProjectInProgressCriteriaEntity } from '../ProjectInProgressCriteriaEntity';

export type GetProjectInProgressCriteriaPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectInProgressCriteria200 = ProjectInProgressCriteriaEntity;
export type GetProjectInProgressCriteriaQueryResponse =
	ProjectInProgressCriteriaEntity;
export type GetProjectInProgressCriteriaQuery = {
	Response: GetProjectInProgressCriteriaQueryResponse;
	PathParams: GetProjectInProgressCriteriaPathParams;
};

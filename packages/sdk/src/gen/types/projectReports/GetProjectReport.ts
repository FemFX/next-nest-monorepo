import type { ProjectReportEntity } from '../ProjectReportEntity';

export type GetProjectReportPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectReport200 = ProjectReportEntity;
export type GetProjectReportQueryResponse = ProjectReportEntity;
export type GetProjectReportQuery = {
	Response: GetProjectReportQueryResponse;
	PathParams: GetProjectReportPathParams;
};

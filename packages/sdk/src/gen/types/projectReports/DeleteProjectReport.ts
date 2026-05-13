import type { ProjectReportEntity } from '../ProjectReportEntity';

export type DeleteProjectReportPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectReport200 = ProjectReportEntity;
export type DeleteProjectReportMutationResponse = ProjectReportEntity;
export type DeleteProjectReportMutation = {
	Response: DeleteProjectReportMutationResponse;
	PathParams: DeleteProjectReportPathParams;
};

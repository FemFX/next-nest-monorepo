import type { ProjectReportEntity } from '../ProjectReportEntity';
import type { UpdateProjectReportDto } from '../UpdateProjectReportDto';

export type UpdateProjectReportPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectReport200 = ProjectReportEntity;
export type UpdateProjectReportMutationRequest = UpdateProjectReportDto;
export type UpdateProjectReportMutationResponse = ProjectReportEntity;
export type UpdateProjectReportMutation = {
	Response: UpdateProjectReportMutationResponse;
	Request: UpdateProjectReportMutationRequest;
	PathParams: UpdateProjectReportPathParams;
};

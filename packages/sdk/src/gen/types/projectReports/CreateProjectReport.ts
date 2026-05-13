import type { CreateProjectReportDto } from '../CreateProjectReportDto';
import type { ProjectReportEntity } from '../ProjectReportEntity';

export type CreateProjectReportPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectReport200 = ProjectReportEntity;
export type CreateProjectReportMutationRequest = CreateProjectReportDto;
export type CreateProjectReportMutationResponse = ProjectReportEntity;
export type CreateProjectReportMutation = {
	Response: CreateProjectReportMutationResponse;
	Request: CreateProjectReportMutationRequest;
	PathParams: CreateProjectReportPathParams;
};

import type { CreateProjectSpecificationSectionDto } from '../CreateProjectSpecificationSectionDto';
import type { ProjectSpecificationSectionEntity } from '../ProjectSpecificationSectionEntity';

export type CreateProjectSpecificationSectionPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectSpecificationSection200 =
	ProjectSpecificationSectionEntity;
export type CreateProjectSpecificationSectionMutationRequest =
	CreateProjectSpecificationSectionDto;
export type CreateProjectSpecificationSectionMutationResponse =
	ProjectSpecificationSectionEntity;
export type CreateProjectSpecificationSectionMutation = {
	Response: CreateProjectSpecificationSectionMutationResponse;
	Request: CreateProjectSpecificationSectionMutationRequest;
	PathParams: CreateProjectSpecificationSectionPathParams;
};

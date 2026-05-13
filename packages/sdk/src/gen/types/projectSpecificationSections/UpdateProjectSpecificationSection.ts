import type { ProjectSpecificationSectionEntity } from '../ProjectSpecificationSectionEntity';
import type { UpdateProjectSpecificationSectionDto } from '../UpdateProjectSpecificationSectionDto';

export type UpdateProjectSpecificationSectionPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectSpecificationSection200 =
	ProjectSpecificationSectionEntity;
export type UpdateProjectSpecificationSectionMutationRequest =
	UpdateProjectSpecificationSectionDto;
export type UpdateProjectSpecificationSectionMutationResponse =
	ProjectSpecificationSectionEntity;
export type UpdateProjectSpecificationSectionMutation = {
	Response: UpdateProjectSpecificationSectionMutationResponse;
	Request: UpdateProjectSpecificationSectionMutationRequest;
	PathParams: UpdateProjectSpecificationSectionPathParams;
};

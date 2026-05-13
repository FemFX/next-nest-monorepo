import type { ProjectSpecificationSectionEntity } from '../ProjectSpecificationSectionEntity';

export type DeleteProjectSpecificationSectionPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectSpecificationSection200 =
	ProjectSpecificationSectionEntity;
export type DeleteProjectSpecificationSectionMutationResponse =
	ProjectSpecificationSectionEntity;
export type DeleteProjectSpecificationSectionMutation = {
	Response: DeleteProjectSpecificationSectionMutationResponse;
	PathParams: DeleteProjectSpecificationSectionPathParams;
};

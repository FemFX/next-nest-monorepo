import type { ProjectSpecificationLineEntity } from '../ProjectSpecificationLineEntity';
import type { UpdateProjectSpecificationLineDto } from '../UpdateProjectSpecificationLineDto';

export type UpdateProjectSpecificationLinePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectSpecificationLine200 = ProjectSpecificationLineEntity;
export type UpdateProjectSpecificationLineMutationRequest =
	UpdateProjectSpecificationLineDto;
export type UpdateProjectSpecificationLineMutationResponse =
	ProjectSpecificationLineEntity;
export type UpdateProjectSpecificationLineMutation = {
	Response: UpdateProjectSpecificationLineMutationResponse;
	Request: UpdateProjectSpecificationLineMutationRequest;
	PathParams: UpdateProjectSpecificationLinePathParams;
};

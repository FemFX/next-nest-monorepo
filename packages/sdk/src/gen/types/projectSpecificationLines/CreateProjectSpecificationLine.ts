import type { CreateProjectSpecificationLineDto } from '../CreateProjectSpecificationLineDto';
import type { ProjectSpecificationLineEntity } from '../ProjectSpecificationLineEntity';

export type CreateProjectSpecificationLinePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectSpecificationLine200 = ProjectSpecificationLineEntity;
export type CreateProjectSpecificationLineMutationRequest =
	CreateProjectSpecificationLineDto;
export type CreateProjectSpecificationLineMutationResponse =
	ProjectSpecificationLineEntity;
export type CreateProjectSpecificationLineMutation = {
	Response: CreateProjectSpecificationLineMutationResponse;
	Request: CreateProjectSpecificationLineMutationRequest;
	PathParams: CreateProjectSpecificationLinePathParams;
};

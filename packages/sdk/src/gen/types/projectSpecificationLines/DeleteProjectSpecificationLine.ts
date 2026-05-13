import type { ProjectSpecificationLineEntity } from '../ProjectSpecificationLineEntity';

export type DeleteProjectSpecificationLinePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectSpecificationLine200 = ProjectSpecificationLineEntity;
export type DeleteProjectSpecificationLineMutationResponse =
	ProjectSpecificationLineEntity;
export type DeleteProjectSpecificationLineMutation = {
	Response: DeleteProjectSpecificationLineMutationResponse;
	PathParams: DeleteProjectSpecificationLinePathParams;
};

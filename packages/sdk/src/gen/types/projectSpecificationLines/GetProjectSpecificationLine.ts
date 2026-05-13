import type { ProjectSpecificationLineEntity } from '../ProjectSpecificationLineEntity';

export type GetProjectSpecificationLinePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectSpecificationLine200 = ProjectSpecificationLineEntity;
export type GetProjectSpecificationLineQueryResponse =
	ProjectSpecificationLineEntity;
export type GetProjectSpecificationLineQuery = {
	Response: GetProjectSpecificationLineQueryResponse;
	PathParams: GetProjectSpecificationLinePathParams;
};

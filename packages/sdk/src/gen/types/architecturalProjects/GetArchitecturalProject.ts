import type { ArchitecturalProjectEntity } from '../ArchitecturalProjectEntity';

export type GetArchitecturalProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetArchitecturalProject200 = ArchitecturalProjectEntity;
export type GetArchitecturalProjectQueryResponse = ArchitecturalProjectEntity;
export type GetArchitecturalProjectQuery = {
	Response: GetArchitecturalProjectQueryResponse;
	PathParams: GetArchitecturalProjectPathParams;
};

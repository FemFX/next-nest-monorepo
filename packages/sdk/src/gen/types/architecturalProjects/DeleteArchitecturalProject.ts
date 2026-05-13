import type { ArchitecturalProjectEntity } from '../ArchitecturalProjectEntity';

export type DeleteArchitecturalProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteArchitecturalProject200 = ArchitecturalProjectEntity;
export type DeleteArchitecturalProjectMutationResponse =
	ArchitecturalProjectEntity;
export type DeleteArchitecturalProjectMutation = {
	Response: DeleteArchitecturalProjectMutationResponse;
	PathParams: DeleteArchitecturalProjectPathParams;
};

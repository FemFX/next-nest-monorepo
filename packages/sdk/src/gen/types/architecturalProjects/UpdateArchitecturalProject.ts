import type { ArchitecturalProjectEntity } from '../ArchitecturalProjectEntity';
import type { UpdateArchitecturalProjectDto } from '../UpdateArchitecturalProjectDto';

export type UpdateArchitecturalProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateArchitecturalProject200 = ArchitecturalProjectEntity;
export type UpdateArchitecturalProjectMutationRequest =
	UpdateArchitecturalProjectDto;
export type UpdateArchitecturalProjectMutationResponse =
	ArchitecturalProjectEntity;
export type UpdateArchitecturalProjectMutation = {
	Response: UpdateArchitecturalProjectMutationResponse;
	Request: UpdateArchitecturalProjectMutationRequest;
	PathParams: UpdateArchitecturalProjectPathParams;
};

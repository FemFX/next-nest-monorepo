import type { SubcontractorOnWorkEntity } from '../SubcontractorOnWorkEntity';

export type DeleteWorkSubcontractorPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	subcontractorId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type DeleteWorkSubcontractor200 = SubcontractorOnWorkEntity;
export type DeleteWorkSubcontractorMutationResponse = SubcontractorOnWorkEntity;
export type DeleteWorkSubcontractorMutation = {
	Response: DeleteWorkSubcontractorMutationResponse;
	PathParams: DeleteWorkSubcontractorPathParams;
};

import type { SubcontractorOnWorkEntity } from '../SubcontractorOnWorkEntity';
import type { UpdateSubcontractorOnWorkDto } from '../UpdateSubcontractorOnWorkDto';

export type UpdateWorkSubcontractorPathParams = {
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
export type UpdateWorkSubcontractor200 = SubcontractorOnWorkEntity;
export type UpdateWorkSubcontractorMutationRequest =
	UpdateSubcontractorOnWorkDto;
export type UpdateWorkSubcontractorMutationResponse = SubcontractorOnWorkEntity;
export type UpdateWorkSubcontractorMutation = {
	Response: UpdateWorkSubcontractorMutationResponse;
	Request: UpdateWorkSubcontractorMutationRequest;
	PathParams: UpdateWorkSubcontractorPathParams;
};

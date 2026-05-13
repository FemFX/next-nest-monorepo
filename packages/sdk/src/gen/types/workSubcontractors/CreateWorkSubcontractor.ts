import type { CreateSubcontractorOnWorkDto } from '../CreateSubcontractorOnWorkDto';
import type { SubcontractorOnWorkEntity } from '../SubcontractorOnWorkEntity';

export type CreateWorkSubcontractorPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type CreateWorkSubcontractor200 = SubcontractorOnWorkEntity;
export type CreateWorkSubcontractorMutationRequest =
	CreateSubcontractorOnWorkDto;
export type CreateWorkSubcontractorMutationResponse = SubcontractorOnWorkEntity;
export type CreateWorkSubcontractorMutation = {
	Response: CreateWorkSubcontractorMutationResponse;
	Request: CreateWorkSubcontractorMutationRequest;
	PathParams: CreateWorkSubcontractorPathParams;
};

import type { ProjectAgreementEntity } from '../ProjectAgreementEntity';
import type { UpdateProjectAgreementDto } from '../UpdateProjectAgreementDto';

export type UpdateProjectAgreementPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectAgreement200 = ProjectAgreementEntity;
export type UpdateProjectAgreementMutationRequest = UpdateProjectAgreementDto;
export type UpdateProjectAgreementMutationResponse = ProjectAgreementEntity;
export type UpdateProjectAgreementMutation = {
	Response: UpdateProjectAgreementMutationResponse;
	Request: UpdateProjectAgreementMutationRequest;
	PathParams: UpdateProjectAgreementPathParams;
};

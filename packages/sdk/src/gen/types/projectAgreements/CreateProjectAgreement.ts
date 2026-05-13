import type { CreateProjectAgreementDto } from '../CreateProjectAgreementDto';
import type { ProjectAgreementEntity } from '../ProjectAgreementEntity';

export type CreateProjectAgreementPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectAgreement200 = ProjectAgreementEntity;
export type CreateProjectAgreementMutationRequest = CreateProjectAgreementDto;
export type CreateProjectAgreementMutationResponse = ProjectAgreementEntity;
export type CreateProjectAgreementMutation = {
	Response: CreateProjectAgreementMutationResponse;
	Request: CreateProjectAgreementMutationRequest;
	PathParams: CreateProjectAgreementPathParams;
};

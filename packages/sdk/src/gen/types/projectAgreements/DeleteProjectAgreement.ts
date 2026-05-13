import type { ProjectAgreementEntity } from '../ProjectAgreementEntity';

export type DeleteProjectAgreementPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectAgreement200 = ProjectAgreementEntity;
export type DeleteProjectAgreementMutationResponse = ProjectAgreementEntity;
export type DeleteProjectAgreementMutation = {
	Response: DeleteProjectAgreementMutationResponse;
	PathParams: DeleteProjectAgreementPathParams;
};

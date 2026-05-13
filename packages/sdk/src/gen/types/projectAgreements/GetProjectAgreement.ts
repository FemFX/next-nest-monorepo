import type { ProjectAgreementEntity } from '../ProjectAgreementEntity';

export type GetProjectAgreementPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectAgreement200 = ProjectAgreementEntity;
export type GetProjectAgreementQueryResponse = ProjectAgreementEntity;
export type GetProjectAgreementQuery = {
	Response: GetProjectAgreementQueryResponse;
	PathParams: GetProjectAgreementPathParams;
};

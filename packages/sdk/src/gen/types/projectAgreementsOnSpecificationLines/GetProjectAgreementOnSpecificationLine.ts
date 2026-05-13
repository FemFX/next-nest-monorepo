import type { ProjectAgreementOnSpecificationLineEntity } from '../ProjectAgreementOnSpecificationLineEntity';

export type GetProjectAgreementOnSpecificationLinePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	lineId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	agreementId: number;
};
export type GetProjectAgreementOnSpecificationLine200 =
	ProjectAgreementOnSpecificationLineEntity;
export type GetProjectAgreementOnSpecificationLineQueryResponse =
	ProjectAgreementOnSpecificationLineEntity;
export type GetProjectAgreementOnSpecificationLineQuery = {
	Response: GetProjectAgreementOnSpecificationLineQueryResponse;
	PathParams: GetProjectAgreementOnSpecificationLinePathParams;
};

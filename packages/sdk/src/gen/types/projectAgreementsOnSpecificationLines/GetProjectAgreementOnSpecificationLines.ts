import type { GetProjectAgreementOnSpecificationLinesResponse } from '../GetProjectAgreementOnSpecificationLinesResponse';

export type GetProjectAgreementOnSpecificationLinesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	agreementId: number;
};
export type GetProjectAgreementOnSpecificationLines200 =
	GetProjectAgreementOnSpecificationLinesResponse;
export type GetProjectAgreementOnSpecificationLinesQueryResponse =
	GetProjectAgreementOnSpecificationLinesResponse;
export type GetProjectAgreementOnSpecificationLinesQuery = {
	Response: GetProjectAgreementOnSpecificationLinesQueryResponse;
	PathParams: GetProjectAgreementOnSpecificationLinesPathParams;
};

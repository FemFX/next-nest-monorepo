import type { ProjectAgreementOnSpecificationLineEntity } from '../ProjectAgreementOnSpecificationLineEntity';

export type DeleteProjectAgreementOnSpecificationLinePathParams = {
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
export type DeleteProjectAgreementOnSpecificationLine200 =
	ProjectAgreementOnSpecificationLineEntity;
export type DeleteProjectAgreementOnSpecificationLineMutationResponse =
	ProjectAgreementOnSpecificationLineEntity;
export type DeleteProjectAgreementOnSpecificationLineMutation = {
	Response: DeleteProjectAgreementOnSpecificationLineMutationResponse;
	PathParams: DeleteProjectAgreementOnSpecificationLinePathParams;
};

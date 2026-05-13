import type { CreateProjectAgreementOnSpecificationLineDto } from '../CreateProjectAgreementOnSpecificationLineDto';
import type { ProjectAgreementOnSpecificationLineEntity } from '../ProjectAgreementOnSpecificationLineEntity';

export type CreateProjectAgreementOnSpecificationLinePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	agreementId: number;
};
export type CreateProjectAgreementOnSpecificationLine200 =
	ProjectAgreementOnSpecificationLineEntity;
export type CreateProjectAgreementOnSpecificationLineMutationRequest =
	CreateProjectAgreementOnSpecificationLineDto;
export type CreateProjectAgreementOnSpecificationLineMutationResponse =
	ProjectAgreementOnSpecificationLineEntity;
export type CreateProjectAgreementOnSpecificationLineMutation = {
	Response: CreateProjectAgreementOnSpecificationLineMutationResponse;
	Request: CreateProjectAgreementOnSpecificationLineMutationRequest;
	PathParams: CreateProjectAgreementOnSpecificationLinePathParams;
};

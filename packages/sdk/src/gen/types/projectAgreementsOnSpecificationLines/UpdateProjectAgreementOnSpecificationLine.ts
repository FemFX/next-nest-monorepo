import type { ProjectAgreementOnSpecificationLineEntity } from '../ProjectAgreementOnSpecificationLineEntity';
import type { UpdateProjectAgreementOnSpecificationLineDto } from '../UpdateProjectAgreementOnSpecificationLineDto';

export type UpdateProjectAgreementOnSpecificationLinePathParams = {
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
export type UpdateProjectAgreementOnSpecificationLine200 =
	ProjectAgreementOnSpecificationLineEntity;
export type UpdateProjectAgreementOnSpecificationLineMutationRequest =
	UpdateProjectAgreementOnSpecificationLineDto;
export type UpdateProjectAgreementOnSpecificationLineMutationResponse =
	ProjectAgreementOnSpecificationLineEntity;
export type UpdateProjectAgreementOnSpecificationLineMutation = {
	Response: UpdateProjectAgreementOnSpecificationLineMutationResponse;
	Request: UpdateProjectAgreementOnSpecificationLineMutationRequest;
	PathParams: UpdateProjectAgreementOnSpecificationLinePathParams;
};

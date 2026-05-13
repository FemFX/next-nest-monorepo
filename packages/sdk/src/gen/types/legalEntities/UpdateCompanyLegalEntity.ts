import type { CompanyLegalEntity } from '../CompanyLegalEntity';
import type { UpdateCompanyLegalEntityDto } from '../UpdateCompanyLegalEntityDto';

export type UpdateCompanyLegalEntityPathParams = {
	/**
	 * @description Уникальный идентификатор юридического лица компании
	 * @type number
	 */
	id: number;
};
export type UpdateCompanyLegalEntity200 = CompanyLegalEntity;
export type UpdateCompanyLegalEntityMutationRequest =
	UpdateCompanyLegalEntityDto;
export type UpdateCompanyLegalEntityMutationResponse = CompanyLegalEntity;
export type UpdateCompanyLegalEntityMutation = {
	Response: UpdateCompanyLegalEntityMutationResponse;
	Request: UpdateCompanyLegalEntityMutationRequest;
	PathParams: UpdateCompanyLegalEntityPathParams;
};

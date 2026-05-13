import type { CompanyLegalEntity } from '../CompanyLegalEntity';

export type DeleteCompanyLegalEntityPathParams = {
	/**
	 * @description Уникальный идентификатор юридического лица компании
	 * @type number
	 */
	id: number;
};
export type DeleteCompanyLegalEntity200 = CompanyLegalEntity;
export type DeleteCompanyLegalEntityMutationResponse = CompanyLegalEntity;
export type DeleteCompanyLegalEntityMutation = {
	Response: DeleteCompanyLegalEntityMutationResponse;
	PathParams: DeleteCompanyLegalEntityPathParams;
};

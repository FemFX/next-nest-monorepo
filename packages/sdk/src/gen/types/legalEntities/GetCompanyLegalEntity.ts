import type { CompanyLegalEntity } from '../CompanyLegalEntity';

export type GetCompanyLegalEntityPathParams = {
	/**
	 * @description Уникальный идентификатор юридического лица компании
	 * @type number
	 */
	id: number;
};
export type GetCompanyLegalEntity200 = CompanyLegalEntity;
export type GetCompanyLegalEntityQueryResponse = CompanyLegalEntity;
export type GetCompanyLegalEntityQuery = {
	Response: GetCompanyLegalEntityQueryResponse;
	PathParams: GetCompanyLegalEntityPathParams;
};

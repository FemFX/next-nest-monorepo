import type { CompanyLegalEntity } from '../CompanyLegalEntity';
import type { CreateCompanyLegalEntityDto } from '../CreateCompanyLegalEntityDto';

export type CreateCompanyLegalEntity201 = CompanyLegalEntity;
export type CreateCompanyLegalEntityMutationRequest =
	CreateCompanyLegalEntityDto;
export type CreateCompanyLegalEntityMutationResponse = CompanyLegalEntity;
export type CreateCompanyLegalEntityMutation = {
	Response: CreateCompanyLegalEntityMutationResponse;
	Request: CreateCompanyLegalEntityMutationRequest;
};

import type { CreateFinancialAccountDto } from '../CreateFinancialAccountDto';
import type { FinancialAccountEntity } from '../FinancialAccountEntity';

export type CreateFinancialAccount200 = FinancialAccountEntity;
export type CreateFinancialAccountMutationRequest = CreateFinancialAccountDto;
export type CreateFinancialAccountMutationResponse = FinancialAccountEntity;
export type CreateFinancialAccountMutation = {
	Response: CreateFinancialAccountMutationResponse;
	Request: CreateFinancialAccountMutationRequest;
};

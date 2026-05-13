import type { ReorderProjectWorksBody } from '../ReorderProjectWorksBody';
import type { ReorderProjectWorksResponse } from '../ReorderProjectWorksResponse';

export type ReorderProjectWorks200 = ReorderProjectWorksResponse;
export type ReorderProjectWorksMutationRequest = ReorderProjectWorksBody;
export type ReorderProjectWorksMutationResponse = ReorderProjectWorksResponse;
export type ReorderProjectWorksMutation = {
	Response: ReorderProjectWorksMutationResponse;
	Request: ReorderProjectWorksMutationRequest;
};

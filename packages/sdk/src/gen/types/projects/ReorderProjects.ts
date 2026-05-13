import type { ReorderProjectsBody } from '../ReorderProjectsBody';
import type { ReorderProjectsResponse } from '../ReorderProjectsResponse';

export type ReorderProjects200 = ReorderProjectsResponse;
export type ReorderProjectsMutationRequest = ReorderProjectsBody;
export type ReorderProjectsMutationResponse = ReorderProjectsResponse;
export type ReorderProjectsMutation = {
	Response: ReorderProjectsMutationResponse;
	Request: ReorderProjectsMutationRequest;
};

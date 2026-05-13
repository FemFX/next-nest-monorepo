import type { UpdateTaskMembersDto } from '../UpdateTaskMembersDto';
import type { UpdateTaskMembersResponse } from '../UpdateTaskMembersResponse';

export type UpdateTaskMembers200 = UpdateTaskMembersResponse;
export type UpdateTaskMembersMutationRequest = UpdateTaskMembersDto;
export type UpdateTaskMembersMutationResponse = UpdateTaskMembersResponse;
export type UpdateTaskMembersMutation = {
	Response: UpdateTaskMembersMutationResponse;
	Request: UpdateTaskMembersMutationRequest;
};

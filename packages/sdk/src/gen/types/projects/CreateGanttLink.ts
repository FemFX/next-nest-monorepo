import type { CreateGanttLinkDto } from '../CreateGanttLinkDto';
import type { CreateGanttLinkResponse } from '../CreateGanttLinkResponse';

export type CreateGanttLink200 = CreateGanttLinkResponse;
export type CreateGanttLinkMutationRequest = CreateGanttLinkDto;
export type CreateGanttLinkMutationResponse = CreateGanttLinkResponse;
export type CreateGanttLinkMutation = {
	Response: CreateGanttLinkMutationResponse;
	Request: CreateGanttLinkMutationRequest;
};

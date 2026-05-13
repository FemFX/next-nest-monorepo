import type { UpdateGanttWorkDto } from '../UpdateGanttWorkDto';
import type { UpdateGanttWorkResponse } from '../UpdateGanttWorkResponse';

export type UpdateGanttWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateGanttWork200 = UpdateGanttWorkResponse;
export type UpdateGanttWorkMutationRequest = UpdateGanttWorkDto;
export type UpdateGanttWorkMutationResponse = UpdateGanttWorkResponse;
export type UpdateGanttWorkMutation = {
	Response: UpdateGanttWorkMutationResponse;
	Request: UpdateGanttWorkMutationRequest;
	PathParams: UpdateGanttWorkPathParams;
};

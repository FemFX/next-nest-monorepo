import type { DeleteGanttLinkResponse } from '../DeleteGanttLinkResponse';

export type DeleteGanttLinkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	target: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	source: number;
};
export type DeleteGanttLink200 = DeleteGanttLinkResponse;
export type DeleteGanttLinkMutationResponse = DeleteGanttLinkResponse;
export type DeleteGanttLinkMutation = {
	Response: DeleteGanttLinkMutationResponse;
	PathParams: DeleteGanttLinkPathParams;
};

import type { GetProjectAdditionalEventsResponse } from '../GetProjectAdditionalEventsResponse';

export type GetProjectAdditionalEventsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectAdditionalEvents200 = GetProjectAdditionalEventsResponse;
export type GetProjectAdditionalEventsQueryResponse =
	GetProjectAdditionalEventsResponse;
export type GetProjectAdditionalEventsQuery = {
	Response: GetProjectAdditionalEventsQueryResponse;
	PathParams: GetProjectAdditionalEventsPathParams;
};

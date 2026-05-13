import type { GetProjectAgreementsOptionsResponse } from '../GetProjectAgreementsOptionsResponse';

export type GetProjectAgreementsOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetProjectAgreementsOptions200 =
	GetProjectAgreementsOptionsResponse;
export type GetProjectAgreementsOptionsQueryResponse =
	GetProjectAgreementsOptionsResponse;
export type GetProjectAgreementsOptionsQuery = {
	Response: GetProjectAgreementsOptionsQueryResponse;
	QueryParams: GetProjectAgreementsOptionsQueryParams;
};

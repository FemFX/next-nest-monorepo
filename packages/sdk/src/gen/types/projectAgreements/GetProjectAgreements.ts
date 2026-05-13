import type { GetProjectAgreementsResponse } from '../GetProjectAgreementsResponse';

export type GetProjectAgreementsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectAgreements200 = GetProjectAgreementsResponse;
export type GetProjectAgreementsQueryResponse = GetProjectAgreementsResponse;
export type GetProjectAgreementsQuery = {
	Response: GetProjectAgreementsQueryResponse;
	PathParams: GetProjectAgreementsPathParams;
};

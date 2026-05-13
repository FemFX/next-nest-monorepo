import type { ProjectFinanceInfoEntity } from '../ProjectFinanceInfoEntity';

export type GetProjectFinancesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectFinances200 = ProjectFinanceInfoEntity;
export type GetProjectFinancesQueryResponse = ProjectFinanceInfoEntity;
export type GetProjectFinancesQuery = {
	Response: GetProjectFinancesQueryResponse;
	PathParams: GetProjectFinancesPathParams;
};

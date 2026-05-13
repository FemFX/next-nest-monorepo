import type { IncomeOutcomeWidgetEntriesDto } from '../IncomeOutcomeWidgetEntriesDto';

export type GetOutcomesQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
	to?: Date | Date | number | Date;
	from?: Date | Date | number | Date;
};
export type GetOutcomes200 = IncomeOutcomeWidgetEntriesDto;
export type GetOutcomesQueryResponse = IncomeOutcomeWidgetEntriesDto;
export type GetOutcomesQuery = {
	Response: GetOutcomesQueryResponse;
	QueryParams: GetOutcomesQueryParams;
};

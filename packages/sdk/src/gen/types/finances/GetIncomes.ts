import type { IncomeOutcomeWidgetEntriesDto } from '../IncomeOutcomeWidgetEntriesDto';

export type GetIncomesQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
	to?: Date | Date | number | Date;
	from?: Date | Date | number | Date;
};
export type GetIncomes200 = IncomeOutcomeWidgetEntriesDto;
export type GetIncomesQueryResponse = IncomeOutcomeWidgetEntriesDto;
export type GetIncomesQuery = {
	Response: GetIncomesQueryResponse;
	QueryParams: GetIncomesQueryParams;
};

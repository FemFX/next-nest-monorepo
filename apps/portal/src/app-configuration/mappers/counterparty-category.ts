import { CounterpartyCategory } from '@manage-easy/sdk/types';

import { LabelProps } from '@gravity-ui/uikit';
import { getOptions } from './_options';

export const counterpartyCategoryMapper: Record<CounterpartyCategory, string> =
	{
		[CounterpartyCategory.Other]: 'Другое',
		[CounterpartyCategory.Client]: 'Клиент',
		[CounterpartyCategory.Employee]: 'Сотрудник',
		[CounterpartyCategory.Subcontractor]: 'Субподрядчик',
		[CounterpartyCategory.Supplier]: 'Поставщик',
	};
export const counterpartyCategoryThemeMapper: Record<
	CounterpartyCategory,
	LabelProps['theme']
> = {
	[CounterpartyCategory.Other]: 'unknown',
	[CounterpartyCategory.Client]: 'warning',
	[CounterpartyCategory.Employee]: 'info',
	[CounterpartyCategory.Subcontractor]: 'success',
	[CounterpartyCategory.Supplier]: 'utility',
};

export const counterpartyCategoryOptions = getOptions(
	Object.values(CounterpartyCategory),
	counterpartyCategoryMapper,
);

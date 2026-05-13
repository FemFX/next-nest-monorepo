import { FinancialAccountType } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const financialAccountTypeMapper: Record<FinancialAccountType, string> =
	{
		[FinancialAccountType.Settlement]: 'Расчетный',
		[FinancialAccountType.Individual]: 'Индивидуальный',
		[FinancialAccountType.Cash]: 'Наличные',
	};

export const financialAccountTypeOptions = getOptions(
	Object.values(FinancialAccountType),
	financialAccountTypeMapper,
);

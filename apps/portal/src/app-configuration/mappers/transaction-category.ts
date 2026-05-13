import { TransactionCategory } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const transactionCategoryMapper: Record<TransactionCategory, string> = {
	[TransactionCategory.Revenue]: 'Выручка',
	[TransactionCategory.DirectCosts]: 'Прямые',
	[TransactionCategory.IndirectCosts]: 'Косвенные',
	[TransactionCategory.BeforeNetProfit]: 'До чистой прибыли',
	[TransactionCategory.AfterNetProfit]: 'После чистой прибыли',
	[TransactionCategory.Other]: 'Прочие',
	[TransactionCategory.Exclude]: 'Исключить',
};
export const transactionCategoryOptions = getOptions(
	Object.values(TransactionCategory),
	transactionCategoryMapper,
);

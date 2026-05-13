import { TransactionType } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const transactionTypeMapper: Record<TransactionType, string> = {
	[TransactionType.Income]: 'Доход',
	[TransactionType.Outcome]: 'Расход',
	[TransactionType.Transfer]: 'Перевод',
};
export const transactionTypeMapperOptions = getOptions(
	Object.values(TransactionType),
	transactionTypeMapper,
);

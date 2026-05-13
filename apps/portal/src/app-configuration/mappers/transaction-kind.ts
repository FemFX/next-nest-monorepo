import { TransactionKind } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const transactionKindMapper: Record<TransactionKind, string> = {
	[TransactionKind.Financial]: 'Финансовая',
	[TransactionKind.Investment]: 'Инвестиционная',
	[TransactionKind.Operational]: 'Операционная',
};
export const transactionKindOptions = getOptions(
	Object.values(TransactionKind),
	transactionKindMapper,
);

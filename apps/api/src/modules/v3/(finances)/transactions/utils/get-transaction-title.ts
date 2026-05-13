import { formatPrice } from '@manage-easy/utils';
import { Transaction, TransactionType } from '@prisma/client';
import dayjs from 'dayjs';

export function getTransactionTitle(
	props: Pick<Transaction, 'amount' | 'date' | 'comment' | 'type'>,
): string {
	let result = '';

	switch (props.type) {
		case TransactionType.Income:
			result += 'Поступление';
			break;
		case TransactionType.Outcome:
			result += 'Расход';
			break;
		case TransactionType.Transfer:
			result += 'Перевод';
			break;
	}

	result += ' ';

	result += formatPrice(props.amount.toNumber());

	result += ' от ';

	result += dayjs(props.date).format('DD.MM.YYYY');

	result += ' - ';

	result += props.comment;

	return result;
}

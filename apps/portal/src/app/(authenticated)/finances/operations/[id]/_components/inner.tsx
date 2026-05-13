'use client';

import {
	DatePickerEditableField,
	NumberInputEditableField,
} from '@manage-easy/editable-fields';
import { TextAreaEditableField } from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import {
	useGetTransaction,
	useUpdateTransaction,
} from '@manage-easy/sdk/hooks/transactions';
import {
	type TransactionEntity,
	TransactionType,
} from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useCallback } from 'react';

import { BankAccountEditableField } from '@/app-configuration/editable-fields/bank-account';
import { CounterpartyEditableField } from '@/app-configuration/editable-fields/counterparty';
import { transactionTypeMapper } from '@/app-configuration/mappers/transaction-type';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';

export function TransactionInnerPage({ id }: { id: number }) {
	const { data } = useGetTransaction(id);

	const { mutateAsync: updateTransaction, isPending } = useUpdateTransaction();

	const onSave = useCallback(
		async ({
			fromAccount,
			toAccount,
			...values
		}: Partial<TransactionEntity>) => {
			await updateTransaction({
				id: id,
				data: {
					...values,
					fromAccountId: fromAccount?.id,
					toAccountId: toAccount?.id,
				},
			});
		},
		[id, updateTransaction],
	);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			responsive
			nameMaxWidth={225}
			entity={data}
			onSave={onSave}
			isLoading={isPending}
			items={[
				{
					name: 'Тип',
					content: data.type ? transactionTypeMapper[data.type] : undefined,
				},
				{
					name: 'Сумма',
					content: formatPrice(data.amount),
					form: (
						<NumberInputEditableField<TransactionEntity>
							path="amount"
							placeholder="Введите сумму"
							priceFormat
						/>
					),
					paths: ['amount'],
				},
				{
					name: 'Комментарий',
					content: data.comment,
					form: (
						<TextAreaEditableField<TransactionEntity>
							path="comment"
							placeholder="Введите комментарий"
						/>
					),
					paths: ['comment'],
				},
				{
					name: 'Дата',
					content: data.date ? formatDateDefault(data.date) : undefined,
					form: <DatePickerEditableField<TransactionEntity> path="date" />,
					paths: ['date'],
				},
				{
					name: 'Счет отправителя',
					content: data.fromAccount ? (
						<Link href={routes.financeAccount(data.fromAccount.id)}>
							{data.fromAccount.title}
						</Link>
					) : undefined,
					form: (
						<BankAccountEditableField<TransactionEntity> path="fromAccount.id" />
					),
					hidden: data.type === TransactionType.Income,
					paths: ['fromAccount.id'],
				},
				{
					name: 'Счет получателя',
					content: data.toAccount ? (
						<Link href={routes.financeAccount(data.toAccount.id)}>
							{data.toAccount.title}
						</Link>
					) : undefined,
					form: (
						<BankAccountEditableField<TransactionEntity> path="toAccount.id" />
					),
					hidden: data.type === TransactionType.Outcome,
					paths: ['toAccount.id'],
				},
				{
					name: 'Контрагент',
					content: data.counterparty ? (
						<Link href={`/counterparties/${data.counterparty.id}`}>
							{data.counterparty.title}
						</Link>
					) : undefined,
					hidden: data.type === TransactionType.Transfer,
					form: (
						<CounterpartyEditableField<TransactionEntity> path="counterpartyId" />
					),
					paths: ['counterpartyId'],
				},
			]}
		/>
	);
}

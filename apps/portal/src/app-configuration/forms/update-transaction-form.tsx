'use client';

import { DatePicker, TextArea, zodResolver } from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	type TransactionEntity,
	TransactionType,
	type UpdateTransactionDto,
} from '@manage-easy/sdk/types';
import { updateTransactionDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { successToast } from '@/lib/toaster';
import {
	useGetTransaction,
	useUpdateTransaction,
} from '@manage-easy/sdk/hooks/transactions';
import { NumberInput as BaseNumberInput, Show } from '@manage-easy/ui';
import { useEffect, useState } from 'react';
import { BankAccountSelect } from '../form-controls-hooked/bank-account';
import { CounterpartySelect } from '../form-controls-hooked/counterparty';

export function UpdateTransactionForm({
	onSuccess,
	id,
}: {
	onSuccess?: (data?: TransactionEntity) => void;
	id: number;
}) {
	const { data } = useGetTransaction(id, {
		query: {
			select: (data) => ({
				amount: data.amount,
				toAccountId: data.toAccountId,
				fromAccountId: data.fromAccountId,
				comment: data.comment,
				title: data.title,
				type: data.type,
				date: data.date,
				counterpartyId: data.counterpartyId,
			}),
		},
	});
	const [amount, setAmount] = useState(0);
	const form = useForm<UpdateTransactionDto>({
		resolver: zodResolver(updateTransactionDtoSchema),
		mode: 'onChange',
		defaultValues: {},
	});

	const { mutateAsync: updateTransaction } = useUpdateTransaction({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
				successToast(
					'transaction-update-success',
					'Транзакция успешно обновлена',
				);
			},
		},
	});

	useEffect(() => {
		if (data) {
			form.setValue('counterpartyId', data.counterpartyId);
			form.setValue('amount', data.amount);
			form.setValue('date', data.date);
			form.setValue('fromAccountId', data.fromAccountId);
			form.setValue('toAccountId', data.toAccountId);
			form.setValue('type', data.type);
			form.setValue('comment', data.comment);
			setAmount(data.amount);
		}
	}, [data, form]);

	const type = form.watch('type');
	return (
		<FormWrapper
			submitButtonText="Сохранить"
			form={form}
			onSubmit={(data) => updateTransaction({ id, data })}
		>
			<FormField required label="Сумма">
				<BaseNumberInput
					name="amount"
					min={0}
					placeholder="Введите сумму"
					value={amount}
					size="l"
					onUpdate={(e) => {
						const value = Number(e);
						setAmount(value);
						form.setValue('amount', value);
						// if (!isSplit) {
						// 	update(0, { ...cashFlows[0], amount: value });
						// }
					}}
					priceFormat
				/>
			</FormField>
			<FormField required label="Дата оплаты">
				<DatePicker control={form.control} name="date" className="w-full" />
			</FormField>
			<FormField label="Примечания к оплате">
				<TextArea
					control={form.control}
					name="comment"
					className="w-full"
					minRows={3}
					placeholder="Примечания к оплате"
				/>
			</FormField>
			<Show when={type === TransactionType.Income}>
				<FormField label="Плательщик (контрагент)">
					<CounterpartySelect control={form.control} name="counterpartyId" />
				</FormField>
				<FormField
					required
					label="Получатель (счет)"
					labelHelpPopover="Счет, на который были отправлены деньги"
				>
					<BankAccountSelect
						control={form.control}
						multiple={false}
						onSuccess={(data) => form.setValue('toAccountId', data?.id)}
						name="toAccountId"
					/>
				</FormField>
			</Show>
			<Show when={type === TransactionType.Outcome}>
				<FormField
					required
					label="Плательщик (счет)"
					labelHelpPopover="Счет, с которого были отправлены деньги"
				>
					<BankAccountSelect
						control={form.control}
						multiple={false}
						onSuccess={(data) => form.setValue('fromAccountId', data?.id)}
						name="fromAccountId"
					/>
				</FormField>
				<FormField label="Получатель (контрагент)">
					<CounterpartySelect control={form.control} name="counterpartyId" />
				</FormField>
			</Show>
		</FormWrapper>
	);
}

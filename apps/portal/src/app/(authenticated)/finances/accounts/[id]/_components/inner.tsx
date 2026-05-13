'use client';

import { useCallback } from 'react';

import {
	NumberInputEditableField,
	PatternTextInputEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import {
	useGetFinancialAccount,
	useUpdateFinancialAccount,
} from '@manage-easy/sdk/hooks/financialAccounts';
import type { FinancialAccountEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';

type FormState = FinancialAccountEntity;

export function BankAccountPageInner({ id }: { id: number }) {
	const { data: bankAccount } = useGetFinancialAccount(id, {});

	const { mutateAsync: updateBankAccount, isPending } =
		useUpdateFinancialAccount();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateBankAccount({
				id: id,
				data: {
					title: values.title,
					type: values.type,
					number: values.number,
					bankName: values.bankName,
					correspondentAccount: values.correspondentAccount,
					bankCode: values.bankCode,
					initialBalance: values.initialBalance
						? Number(values.initialBalance)
						: undefined,
				},
			});
		},
		[id, updateBankAccount],
	);

	if (!bankAccount) {
		return null;
	}

	return (
		<EditableDefinitionList
			responsive
			entity={bankAccount}
			onSave={onSave}
			isLoading={isPending}
			items={[
				{
					name: 'Название',
					content: bankAccount.title,
					form: (
						<TextInputEditableField<FormState>
							path="title"
							placeholder="Введите название"
						/>
					),
					paths: ['title'],
				},
				{
					name: 'Номер счета',
					content: bankAccount.number,
					form: (
						<PatternTextInputEditableField<FormState>
							format="####################"
							path="number"
							placeholder="Введите номер"
						/>
					),
					paths: ['number'],
				},
				{
					name: 'Корреспондентский счет',
					content: bankAccount.correspondentAccount,
					form: (
						<PatternTextInputEditableField<FormState>
							format="####################"
							path="correspondentAccount"
							placeholder="Введите корреспондентский счет"
							hasClear
						/>
					),
					paths: ['correspondentAccount'],
				},
				{
					name: 'Банк',
					content: bankAccount.bankName,
					form: (
						<TextInputEditableField<FormState>
							path="bankName"
							placeholder="Введите банк"
							hasClear
						/>
					),
					paths: ['bankName'],
				},
				{
					name: 'БИК',
					content: bankAccount.bankCode,
					form: (
						<PatternTextInputEditableField<FormState>
							format="#########"
							path="bankCode"
							placeholder="Введите БИК"
						/>
					),
					paths: ['bankCode'],
				},
				{
					name: 'Начальный баланс',
					content: formatPrice(bankAccount.initialBalance),
					form: (
						<NumberInputEditableField<FormState>
							hasClear
							path="initialBalance"
							placeholder="Введите начальный баланс"
							priceFormat
						/>
					),
					paths: ['initialBalance'],
				},
			]}
		/>
	);
}

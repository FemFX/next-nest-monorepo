import { zodResolver } from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	type CreateCashFlowDto,
	TransactionType,
} from '@manage-easy/sdk/types';
import { createCashFlowDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { Divider, Text } from '@gravity-ui/uikit';
import { useCreateCashFlow } from '@manage-easy/sdk/hooks/cashFlows';
import { useGetTransaction } from '@manage-easy/sdk/hooks/transactions';
import { NumberInput } from '@manage-easy/ui';
import { useEffect, useState } from 'react';
import { ArchitecturalProjectSelect } from '../form-controls-hooked/architectural-project';
import { ProjectSelect } from '../form-controls-hooked/project';
import { TransactionSelect } from '../form-controls-hooked/transaction';
import { TransactionCategorySelect } from '../form-controls-hooked/transaction-category';

export function CreateCashFlowForm({
	onSuccess,
	planPaymentId,
	projectId: initialProjectId,
	transactionId: initialTransactionId,
	architecturalProjectId: initialArchitecturalProjectId,
	transactionType,
}: {
	onSuccess?: () => void;
	planPaymentId?: number;
	projectId?: number;
	transactionId?: number;
	architecturalProjectId?: number;
	transactionType?: TransactionType;
}) {
	const [maxAmount, setAmount] = useState<number | null>(null);
	const form = useForm<CreateCashFlowDto>({
		resolver: zodResolver(createCashFlowDtoSchema),
		mode: 'onChange',
		defaultValues: {
			planPaymentId,
			projectId: initialProjectId,
			architecturalProjectId: initialArchitecturalProjectId,
			transactionId: initialTransactionId,
		},
	});
	const transactionId = form.watch('transactionId');
	const amount = form.watch('amount');
	const { data: transaction } = useGetTransaction(transactionId, {
		query: {
			select: (data) => ({
				amount: data.amount,
				cashFlowsAmount: data.cashFlowsAmount,
			}),
			enabled: !!transactionId,
		},
	});
	useEffect(() => {
		if (transaction) {
			form.setValue(
				'amount',
				Math.max(transaction.amount - transaction.cashFlowsAmount, 0),
			);
			setAmount(Math.max(transaction.amount - transaction.cashFlowsAmount, 0));
		}
	}, [transaction, form]);
	useEffect(() => {
		if (amount && maxAmount !== null && amount > maxAmount) {
			form.setValue('amount', maxAmount);
		}
	}, [amount, maxAmount, form]);

	const { mutateAsync: createCashFlow } = useCreateCashFlow({
		mutation: {
			onSuccess: async () => {
				await form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper
			disabled={!transactionId || (maxAmount ?? 0) < amount}
			form={form}
			onSubmit={(data) =>
				createCashFlow({
					data,
				})
			}
		>
			<FormField required label="Операция">
				<TransactionSelect
					type={transactionType}
					undistributed
					disabled={!!initialTransactionId}
					control={form.control}
					name="transactionId"
					placeholder="Выберите операцию"
				/>
			</FormField>
			<FormField required label="Статья">
				<TransactionCategorySelect
					control={form.control}
					name="articleId"
					placeholder="Выберите статью"
				/>
			</FormField>
			<FormField required label="Сумма">
				<NumberInput
					size="l"
					max={maxAmount ?? undefined}
					priceFormat
					name="amount"
					value={amount}
					placeholder="Введите сумму"
					onUpdate={(e) => {
						if (maxAmount && Number(e) > maxAmount) {
							form.setValue('amount', maxAmount);
						}
						form.setValue('amount', Number(e));
					}}
				/>
			</FormField>
			<Divider />
			<div className="flex w-full items-center justify-between">
				<Text variant="subheader-2">Группа</Text>
			</div>
			<FormField label="Проект">
				<ProjectSelect
					control={form.control}
					name="projectId"
					hasClear
					onUpdate={(e) => {
						form.setValue('projectId', e ? Number(e) : null);
					}}
				/>
			</FormField>
			<FormField label="Арх. проект">
				<ArchitecturalProjectSelect
					control={form.control}
					name="architecturalProjectId"
					hasClear
					onUpdate={(e) =>
						form.setValue('architecturalProjectId', e ? Number(e) : null)
					}
				/>
			</FormField>
		</FormWrapper>
	);
}

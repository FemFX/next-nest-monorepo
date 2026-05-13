'use client';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { successToast } from '@/lib/toaster';
import { Divider, Text } from '@gravity-ui/uikit';
import { TextArea, zodResolver } from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	useGetCashFlow,
	useUpdateCashFlow,
} from '@manage-easy/sdk/hooks/cashFlows';
import { useGetTransaction } from '@manage-easy/sdk/hooks/transactions';
import {
	type CashFlowEntity,
	type UpdateCashFlowDto,
} from '@manage-easy/sdk/types';
import { updateCashFlowDtoSchema } from '@manage-easy/sdk/zod';
import { NumberInput } from '@manage-easy/ui';
import { useEffect, useState } from 'react';
import { ArchitecturalProjectSelect } from '../form-controls-hooked/architectural-project';
import { ProjectSelect } from '../form-controls-hooked/project';
import { TransactionCategorySelect } from '../form-controls-hooked/transaction-category';

export function UpdateCashFlowForm({
	onSuccess,
	id,
	initial,
}: {
	onSuccess?: (data?: CashFlowEntity) => void;
	id: number;
	initial: Partial<CashFlowEntity>;
}) {
	const { data } = useGetCashFlow(id, {
		query: {
			select: (data) => ({
				amount: data.amount,
				articleId: data.articleId,
				transactionId: data.transactionId,
				comment: data.comment,
			}),
		},
	});
	const [maxAmount, setAmount] = useState<number | null>(null);
	const form = useForm<UpdateCashFlowDto>({
		resolver: zodResolver(updateCashFlowDtoSchema),
		mode: 'onChange',
		defaultValues: initial,
	});

	const { mutateAsync: updateCashFlow } = useUpdateCashFlow({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
				successToast('cash-flow-update-success', 'ДДС успешно обновлена');
			},
		},
	});
	const amount = form.watch('amount');

	useEffect(() => {
		if (data) {
			form.setValue('articleId', data.articleId);
			// form.setValue('amount', data.amount);
			form.setValue('comment', data.comment);
		}
	}, [data, form]);

	const { data: transaction, isLoading } = useGetTransaction(
		data?.transactionId ?? -1,
		{
			query: {
				select: (data) => ({
					amount: data.amount,
					cashFlowsAmount: data.cashFlowsAmount,
				}),
				enabled: !!data?.transactionId,
			},
		},
	);
	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (transaction) {
			form.setValue(
				'amount',
				Math.max(
					transaction.amount -
						transaction.cashFlowsAmount +
						(initial?.amount ?? 0),
					0,
				),
			);
			setAmount(
				Math.max(
					transaction.amount -
						transaction.cashFlowsAmount +
						(initial?.amount ?? 0),
					0,
				),
			);
		}
	}, [transaction, form]);
	useEffect(() => {
		if (amount && maxAmount !== null && amount > maxAmount) {
			form.setValue('amount', maxAmount);
		}
	}, [amount, maxAmount, form]);
	return (
		<FormWrapper
			disabled={(maxAmount ?? 0) < (amount ?? 0)}
			submitButtonText="Сохранить"
			form={form}
			onSubmit={(data) => updateCashFlow({ id: id, data })}
		>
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
			<FormField label="Комментарий">
				<TextArea
					minRows={3}
					control={form.control}
					name="comment"
					placeholder="Введите комментарий"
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

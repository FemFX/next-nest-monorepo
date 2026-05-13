'use client';

import { useCallback } from 'react';

import { TransactionTypeLabel } from '@/app-configuration/labels/transaction-type';
import { Link } from '@/components/ui/link';
import { cn } from '@manage-easy/cn';
import {
	EditableDefinitionList,
	NumberInputEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetPlanPayment,
	useUpdatePlanPayment,
} from '@manage-easy/sdk/hooks/planPayments';
import { PlanPaymentEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

export function PlanPaymentInnerPage({ id }: { id: number }) {
	const { data } = useGetPlanPayment(id);

	const { mutateAsync: updatePlanPayment, isPending } = useUpdatePlanPayment();

	const onSave = useCallback(
		async (values: Partial<PlanPaymentEntity>) => {
			await updatePlanPayment({
				id,
				data: values,
			});
		},
		[id, updatePlanPayment],
	);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			entity={data}
			onSave={onSave}
			isLoading={isPending}
			items={[
				{
					name: 'Название',
					content: data.title,
					form: (
						<TextInputEditableField<PlanPaymentEntity>
							path="title"
							placeholder="Введите название"
						/>
					),
					paths: ['title'],
				},
				{
					name: 'Описание',
					content: data.description,
					form: (
						<TextInputEditableField<PlanPaymentEntity>
							path="description"
							placeholder="Введите описание"
						/>
					),
					paths: ['description'],
				},
				{
					name: 'Условия оплаты',
					content: data.description,
					form: (
						<TextInputEditableField<PlanPaymentEntity>
							path="description"
							placeholder="При уведомлении об окончании работ по изготовлению фундамента"
						/>
					),
					paths: ['description'],
				},
				{
					name: 'Тип',
					content: <TransactionTypeLabel value={data.type} />,
					// form: !data.projectAgreementId ? (
					// 	<SelectEditableField<PlanPaymentEntity>
					// 		options={transactionTypeMapperOptions}
					// 		path="type"
					// 		placeholder="Выберите тип"
					// 	/>
					// ) : undefined,
					paths: ['type'],
				},
				{
					name: 'Сумма',
					content: formatPrice(data.amount),
					form: !data.projectAgreementId ? (
						<NumberInputEditableField<PlanPaymentEntity>
							priceFormat
							path="amount"
							placeholder="Введите сумму"
						/>
					) : undefined,
					paths: ['amount'],
				},
				{
					name: 'Оплаченная сумма',
					content: formatPrice(data.paidAmount),
				},
				{
					name: 'Оплачен?',
					content: (
						<div
							className={cn({
								'text-green-300': data.isPaid,
								'text-red-400': !data.isPaid,
							})}
						>
							{data.isPaid
								? 'Да'
								: `Нет (${formatPrice(data.paidAmount)} / ${formatPrice(data.amount)})`}
						</div>
					),
				},
				{
					name: 'Проект',
					content: data.projectTitle ? (
						<Link href={`/projects/construction/${data.projectId}`}>
							{data.projectTitle}
						</Link>
					) : undefined,
				},
				{
					name: 'Архитектурный проект',
					content: data.architecturalProjectTitle ? (
						<Link
							href={`/projects/architectural/${data.architecturalProjectId}`}
						>
							{data.architecturalProjectTitle}
						</Link>
					) : undefined,
				},
				{
					name: 'ID',
					content: data.id,
				},
				{
					name: 'Создана',
					content: formatDateDefault(data.createdAt),
				},
				{
					name: 'Обновлена',
					content: data.updatedAt
						? formatDateDefault(data.updatedAt)
						: undefined,
				},
			]}
		/>
	);
}

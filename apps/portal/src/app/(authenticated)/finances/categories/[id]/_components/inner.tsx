'use client';

import { useCallback } from 'react';

import { SelectEditableField } from '@manage-easy/editable-fields';
import { TextInputEditableField } from '@manage-easy/editable-fields';
import { TextAreaEditableField } from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import {
	useGetFinancialArticle,
	useUpdateFinancialArticle,
} from '@manage-easy/sdk/hooks/financialArticles';
import type { FinancialArticleEntity } from '@manage-easy/sdk/types';

import { TransactionKindLabel } from '@/app-configuration/labels/transaction-category';
import { TransactionTypeLabel } from '@/app-configuration/labels/transaction-type';
import { transactionKindOptions } from '@/app-configuration/mappers/transaction-kind';
import { transactionTypeMapperOptions } from '@/app-configuration/mappers/transaction-type';

type FormState = FinancialArticleEntity;

export function TransactionCategoryPageInner({ id }: { id: number }) {
	const { data: transactionCategory } = useGetFinancialArticle(id);

	const { mutateAsync: updateTransactionCategory, isPending } =
		useUpdateFinancialArticle();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateTransactionCategory({
				id: id,
				data: {
					title: values.title,
					description: values.description,
					type: values.type,
					kind: values.kind,
					isArchived: values.isArchived,
				},
			});
		},
		[id, updateTransactionCategory],
	);

	if (!transactionCategory) {
		return null;
	}

	return (
		<EditableDefinitionList
			responsive
			entity={transactionCategory}
			onSave={onSave}
			isLoading={isPending}
			items={[
				{
					name: 'Название',
					content: transactionCategory.title,
					form: (
						<TextInputEditableField<FormState>
							path="title"
							placeholder="Введите название"
						/>
					),
					paths: ['title'],
				},
				{
					name: 'Описание',
					content: transactionCategory.description,
					form: (
						<TextAreaEditableField<FormState>
							path="description"
							placeholder="Введите описание"
						/>
					),
					paths: ['description'],
				},
				{
					name: 'Тип',
					content: transactionCategory?.type ? (
						<TransactionTypeLabel value={transactionCategory.type} />
					) : undefined,
					form: (
						<SelectEditableField<FormState>
							path="type"
							placeholder="Выберите тип"
							options={transactionTypeMapperOptions}
						/>
					),
					paths: ['type'],
				},
				{
					name: 'Вид деятельности',
					content: transactionCategory?.kind ? (
						<TransactionKindLabel value={transactionCategory.kind} />
					) : undefined,
					form: (
						<SelectEditableField<FormState>
							path="kind"
							placeholder="Выберите вид деятельности"
							options={transactionKindOptions}
						/>
					),
					paths: ['kind'],
				},
			]}
		/>
	);
}

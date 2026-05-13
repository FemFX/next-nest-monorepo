import { zodResolver } from '@manage-easy/hook-forms';
import {
	FormField,
	Select,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateFinancialArticle } from '@manage-easy/sdk/hooks/financialArticles';
import type {
	CreateFinancialArticleDto,
	FinancialArticleEntity,
	TransactionCategory,
	TransactionType,
} from '@manage-easy/sdk/types';
import { createFinancialArticleDtoSchema } from '@manage-easy/sdk/zod';

import { transactionKindOptions } from '@/app-configuration/mappers/transaction-kind';
import { transactionTypeMapperOptions } from '@/app-configuration/mappers/transaction-type';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { transactionCategoryOptions } from '../mappers/transaction-category';

export const CreateFinancialArticleForm = ({
	onSuccess,
	type,
	category,
}: {
	onSuccess?: (data?: FinancialArticleEntity) => void;
	type?: TransactionType;
	category?: TransactionCategory;
}) => {
	const form = useForm<CreateFinancialArticleDto>({
		resolver: zodResolver(createFinancialArticleDtoSchema),
		mode: 'onChange',
		defaultValues: {
			kind: undefined,
			type,
			category,
			title: '',
		},
	});

	const { mutateAsync: createFinancialArticle } = useCreateFinancialArticle({
		mutation: {
			onSuccess: (data) => {
				form.reset();
				onSuccess?.(data);
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createFinancialArticle({
					data,
				})
			}
		>
			<FormField required label="Тип операций">
				<Select
					control={form.control}
					name="type"
					options={transactionTypeMapperOptions}
					placeholder="Выберите тип операций"
				/>
			</FormField>
			<FormField required label="Вид деятельности">
				<Select
					control={form.control}
					name="kind"
					options={transactionKindOptions.filter(
						(option) => option.value !== 'Transfer',
					)}
					placeholder="Выберите вид деятельности"
				/>
			</FormField>
			<FormField required label="Категория">
				<Select
					control={form.control}
					name="category"
					options={transactionCategoryOptions}
					placeholder="Выберите категорию"
				/>
			</FormField>

			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание">
				<TextArea
					control={form.control}
					name="description"
					placeholder="Введите описание"
					minRows={3}
				/>
			</FormField>
		</FormWrapper>
	);
};

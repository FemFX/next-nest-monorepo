import { Select, zodResolver } from '@manage-easy/hook-forms';
import { FormField, NumberInput, TextInput } from '@manage-easy/hook-forms';
import { MaskedInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateFinancialAccount } from '@manage-easy/sdk/hooks/financialAccounts';
import {
	CreateFinancialAccountDto,
	FinancialAccountEntity,
	FinancialAccountType,
} from '@manage-easy/sdk/types';
import { createFinancialAccountDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { financialAccountTypeOptions } from '../mappers/financial-account-type';

export const CreateBankAccountForm = ({
	onSuccess,
}: {
	onSuccess?: (data?: FinancialAccountEntity) => void;
}) => {
	const form = useForm<CreateFinancialAccountDto>({
		resolver: zodResolver(createFinancialAccountDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			type: FinancialAccountType.Settlement,
		},
	});

	const { mutateAsync: createBankAccount } = useCreateFinancialAccount({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
			},
		},
	});

	const type = form.watch('type');

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createBankAccount({
					data,
				})
			}
		>
			<FormField required label="Тип">
				<Select
					name="type"
					control={form.control}
					options={financialAccountTypeOptions}
					placeholder="Введите тип"
				/>
			</FormField>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>

			{type !== 'Cash' && (
				<>
					<FormField label="Номер счета">
						<MaskedInput
							mask="####################"
							name="number"
							control={form.control}
							placeholder="Введите номер счета"
						/>
					</FormField>
					<FormField label="Корреспондентский счет">
						<MaskedInput
							mask="###-##-###-#-####-#######"
							control={form.control}
							name="correspondentAccount"
							placeholder="Введите корреспондентский счет"
						/>
					</FormField>

					<FormField label="Банк">
						<div className="flex items-center gap-4">
							<TextInput
								control={form.control}
								name="bankName"
								placeholder="Сбербанк"
								label="Название: "
							/>
							<MaskedInput
								mask="##-##-##-###"
								control={form.control}
								name="bankCode"
								label="БИК: "
								placeholder="99-99-99-999"
							/>
						</div>
					</FormField>
				</>
			)}

			<FormField label="Начальная сумма">
				<NumberInput
					control={form.control}
					name="initialBalance"
					placeholder="Введите начальный остаток"
					priceFormat
				/>
			</FormField>
		</FormWrapper>
	);
};

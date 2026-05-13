'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, NumberInput, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateResourceSupplier } from '@manage-easy/sdk/hooks/resourceSuppliers';
import {
	CounterpartyCategory,
	type CreateSupplierOnResourceDto,
} from '@manage-easy/sdk/types';
import { createSupplierOnResourceDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { CounterpartySelect } from '../form-controls-hooked/counterparty';

export function CreateResourceSupplierForm({
	onSuccess,
	resourceId,
}: {
	onSuccess?: () => void;
	resourceId: number;
}) {
	const form = useForm<CreateSupplierOnResourceDto>({
		resolver: zodResolver(createSupplierOnResourceDtoSchema),
		mode: 'onChange',
		defaultValues: {
			supplierId: undefined,
		},
	});

	const { mutateAsync: createSupplierOnResource } = useCreateResourceSupplier({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) => createSupplierOnResource({ resourceId, data })}
		>
			<FormField required label="Поставщик">
				<CounterpartySelect
					categories={[CounterpartyCategory.Supplier]}
					resourceId={resourceId}
					control={form.control}
					name="supplierId"
					placeholder="Выберите поставщика"
					numberValue
				/>
			</FormField>
			<FormField label="Стоимость, ед">
				<NumberInput
					control={form.control}
					name="unitPrice"
					placeholder="Выберите стоимость"
					priceFormat
				/>
			</FormField>
			<FormField label="Ссылка">
				<TextInput
					control={form.control}
					name="url"
					placeholder="Введите ссылку"
				/>
			</FormField>
		</FormWrapper>
	);
}

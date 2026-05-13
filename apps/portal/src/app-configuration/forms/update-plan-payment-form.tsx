import { useEffect } from 'react';

import {
	DatePicker,
	NumberInput,
	TextInput,
	zodResolver,
} from '@manage-easy/hook-forms';
import { FormField, TextArea } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	useGetPlanPayment,
	useUpdatePlanPayment,
} from '@manage-easy/sdk/hooks/planPayments';
import { type UpdatePlanPaymentDto } from '@manage-easy/sdk/types';
import { updatePlanPaymentDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function UpdatePlanPaymentForm({
	onSuccess,
	id,
}: {
	id: number;
	onSuccess?: () => void;
}) {
	const { data } = useGetPlanPayment(id);
	const form = useForm<UpdatePlanPaymentDto>({
		resolver: zodResolver(updatePlanPaymentDtoSchema),
		mode: 'onChange',
		defaultValues: {},
	});

	const { mutateAsync: updatePlanPayment } = useUpdatePlanPayment({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	useEffect(() => {
		if (data) {
			form.setValue('title', data.title);
			form.setValue('amount', data.amount);
			form.setValue('date', data.date);
			form.setValue('description', data.description);
			form.setValue('type', data.type);
		}
	}, [data, form]);

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				updatePlanPayment({
					data,
					id,
				})
			}
		>
			<div className="grid grid-cols-2 gap-4">
				<FormField label="Дата платежа" required>
					<DatePicker className="w-full" control={form.control} name="date" />
				</FormField>
				<FormField label="Сумма платежа" required>
					<NumberInput control={form.control} name="amount" priceFormat />
				</FormField>
			</div>
			<FormField label="Название" required>
				<TextInput control={form.control} name="title" />
			</FormField>
			<FormField label="Описание">
				<TextArea control={form.control} name="description" minRows={3} />
			</FormField>
		</FormWrapper>
	);
}

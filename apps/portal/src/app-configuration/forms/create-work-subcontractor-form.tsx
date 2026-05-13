'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, NumberInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateWorkSubcontractor } from '@manage-easy/sdk/hooks/workSubcontractors';
import {
	CounterpartyCategory,
	type CreateSubcontractorOnWorkDto,
} from '@manage-easy/sdk/types';
import { createSubcontractorOnWorkDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { errorToast, successToast } from '@/lib/toaster';

import { CounterpartySelect } from '../form-controls-hooked/counterparty';

export function CreateWorkSubcontractorForm({
	onSuccess,
	workId,
}: {
	onSuccess?: () => void;
	workId: number;
}) {
	const form = useForm<CreateSubcontractorOnWorkDto>({
		resolver: zodResolver(createSubcontractorOnWorkDtoSchema),
		mode: 'onChange',
		defaultValues: {
			subcontractorId: undefined,
		},
	});
	const { mutateAsync: createSubcontractorOnWork } = useCreateWorkSubcontractor(
		{
			mutation: {
				onSuccess: async () => {
					form.reset();
					onSuccess?.();
					successToast('works-create-success', 'Связь успешно создана');
				},
				onError: () => {
					errorToast('works-create-error', 'Не удалось создать связь');
				},
			},
		},
	);
	return (
		<FormWrapper
			form={form}
			onSubmit={(data) => createSubcontractorOnWork({ workId, data })}
		>
			<FormField required label="Субподрядчик">
				<CounterpartySelect
					categories={[CounterpartyCategory.Subcontractor]}
					workId={workId}
					control={form.control}
					name="subcontractorId"
					placeholder="Выберите субподрядчика"
					numberValue
				/>
			</FormField>

			<FormField required label="Стоимость, ед">
				<NumberInput
					control={form.control}
					name="unitPrice"
					priceFormat
					placeholder="Введите стоимость"
				/>
			</FormField>
		</FormWrapper>
	);
}

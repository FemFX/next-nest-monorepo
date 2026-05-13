'use client';

import { FormField, TextInput, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateUnitMeasure } from '@manage-easy/sdk/hooks/unitMeasures';
import type {
	CreateUnitMeasureDto,
	UnitMeasureEntity,
} from '@manage-easy/sdk/types';
import { createUnitMeasureDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function CreateUnitMeasureForm({
	onSuccess,
}: {
	onSuccess?: (data: UnitMeasureEntity) => void;
}) {
	const form = useForm<CreateUnitMeasureDto>({
		resolver: zodResolver(createUnitMeasureDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			alias: '',
		},
	});

	const { mutateAsync: createUnitMeasure } = useCreateUnitMeasure({
		mutation: {
			onSuccess: (data) => {
				form.reset();
				onSuccess?.(data);
			},
		},
	});

	return (
		<FormWrapper form={form} onSubmit={(data) => createUnitMeasure({ data })}>
			<FormField
				required
				label="Название"
				className="col-span-2"
				labelHelpPopover="Например, метр"
			>
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField required label="Краткое" labelHelpPopover="Например, м">
				<TextInput
					control={form.control}
					name="alias"
					placeholder="Введите краткое"
				/>
			</FormField>
		</FormWrapper>
	);
}

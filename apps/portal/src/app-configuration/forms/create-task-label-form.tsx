'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import type {
	CreateTaskLabelDto,
	TaskLabelEntity,
} from '@manage-easy/sdk/types';
import { createTaskLabelDtoSchema } from '@manage-easy/sdk/zod';

import { ColorPickerInput } from '@/components/ui/color-picker-input/color-picker-input';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { successToast } from '@/lib/toaster';
import { useCreateTaskLabel } from '@manage-easy/sdk/hooks/taskLabels';

export function CreateTaskLabelForm({
	onSuccess,
}: {
	onSuccess?: (data: TaskLabelEntity) => void;
}) {
	const form = useForm<CreateTaskLabelDto>({
		resolver: zodResolver(createTaskLabelDtoSchema),
		mode: 'onChange',
	});

	const { mutateAsync: createLabel } = useCreateTaskLabel({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
				successToast('labels-create-success', 'Метка успешно создана');
			},
		},
	});
	const title = form.watch('title');
	const color = form.watch('color');

	return (
		<FormWrapper
			disabled={!title || !color}
			form={form}
			onSubmit={(data) => createLabel({ data })}
		>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField required label="Цвет">
				<ColorPickerInput
					defaultValue=""
					onChange={(e) => form.setValue('color', e)}
					value={color}
				/>
			</FormField>
		</FormWrapper>
	);
}

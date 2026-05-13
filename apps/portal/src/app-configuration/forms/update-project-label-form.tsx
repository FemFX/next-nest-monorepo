'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import type {
	ProjectLabelEntity,
	UpdateProjectLabelDto,
} from '@manage-easy/sdk/types';
import { updateProjectLabelDtoSchema } from '@manage-easy/sdk/zod';

import { ColorPickerInput } from '@/components/ui/color-picker-input/color-picker-input';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { successToast } from '@/lib/toaster';
import { useUpdateProjectLabel } from '@manage-easy/sdk/hooks/projectLabels';

export function UpdateLabelForm({
	onSuccess,
	initial,
}: {
	onSuccess?: (data?: ProjectLabelEntity) => void;
	initial: ProjectLabelEntity;
}) {
	const form = useForm<UpdateProjectLabelDto>({
		resolver: zodResolver(updateProjectLabelDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: initial.title,
			color: initial.color,
		},
	});

	const { mutateAsync: updateLabel } = useUpdateProjectLabel({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
				successToast('labels-update-success', 'Метка успешно обновлена');
			},
		},
	});
	const color = form.watch('color');
	return (
		<FormWrapper
			submitButtonText="Сохранить"
			form={form}
			onSubmit={(data) => updateLabel({ id: initial.id, data })}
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

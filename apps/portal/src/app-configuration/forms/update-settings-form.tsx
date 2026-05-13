import {
	Form,
	SubmitButton,
	TextInput,
	zodResolver,
} from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import type { SetSettingValueDto, SettingEntity } from '@manage-easy/sdk/types';
import { setSettingValueDtoSchema } from '@manage-easy/sdk/zod';

import { useSetSettingValue } from '@manage-easy/sdk/hooks/settings';

export function UpdateSettingsForm({
	initial,
}: {
	initial: SettingEntity;
}) {
	const form = useForm<SetSettingValueDto>({
		resolver: zodResolver(setSettingValueDtoSchema),
		mode: 'onChange',
		defaultValues: {
			value: initial.value,
		},
	});

	const { mutateAsync: updateSettings, isPending } = useSetSettingValue({
		mutation: {
			onSuccess: async () => {
				form.reset();
			},
		},
	});

	return (
		<Form
			className="w-full"
			form={form}
			onSubmit={form.handleSubmit((data) =>
				updateSettings({
					key: initial.key,
					data: { value: data.value },
				}),
			)}
		>
			<div className="w-full gap-4 pb-[10px]">
				<FormField label="Название портала">
					<TextInput
						className="w-full!"
						control={form.control}
						name="value"
						placeholder="Введите название"
					/>
				</FormField>

				<SubmitButton className="mt-2 min-w-[128px]" disabled={isPending}>
					Сохранить
				</SubmitButton>
			</div>
		</Form>
	);
}

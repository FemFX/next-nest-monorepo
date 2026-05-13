'use client';

import { TrashBin } from '@gravity-ui/icons';
import { Button, Divider, Icon, Tooltip } from '@gravity-ui/uikit';
import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useFieldArray, useForm } from '@manage-easy/hook-forms';
import { useCreateTaskChecklist } from '@manage-easy/sdk/hooks/taskChecklists';
import type { CreateTaskChecklistDto } from '@manage-easy/sdk/types';
import { createTaskChecklistDtoSchema } from '@manage-easy/sdk/zod';

import { CreateButton } from '@/components/ui/create-button';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function CreateTaskChecklistForm({
	onSuccess,
	taskId,
}: {
	onSuccess?: () => void;
	taskId: number;
}) {
	const form = useForm<CreateTaskChecklistDto>({
		resolver: zodResolver(createTaskChecklistDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: 'Чек-Лист',
			items: [],
		},
	});
	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: 'items',
	});
	const { mutateAsync: addChecklist } = useCreateTaskChecklist({
		mutation: { onSuccess },
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) => addChecklist({ data, id: taskId })}
		>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<Divider />
			{fields.map((field, index) => (
				<div key={index.toString()} className="flex gap-1.5">
					<TextInput
						control={form.control}
						name={`items.${index}.title`}
						placeholder="Введите название"
					/>
					<Tooltip content="Удалить" openDelay={200}>
						<Button
							size="l"
							view="flat-secondary"
							className="flex size-full shrink-0 items-center justify-center"
							onClick={() => remove(index)}
						>
							<Icon data={TrashBin} />
						</Button>
					</Tooltip>
				</div>
			))}
			<CreateButton size="m" onClick={() => append({ title: '' })}>
				Добавить элемент
			</CreateButton>
		</FormWrapper>
	);
}

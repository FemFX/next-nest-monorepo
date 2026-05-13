import { useEffect } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useGetTask, useUpdateTask } from '@manage-easy/sdk/hooks/tasks';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export const RenameTaskDialog = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		const { data: task } = useGetTask(taskId);

		const form = useForm<{ title: string }>({
			mode: 'onChange',
			defaultValues: {
				title: task?.title || '',
			},
		});

		useEffect(() => {
			if (task) {
				form.reset({
					title: task.title,
				});
			}
		}, [task, form]);

		const { mutateAsync: updateTask } = useUpdateTask({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseDialogWrapper title={`Переименовать задачу №${taskId}`} size="s">
				<FormWrapper
					form={form}
					onSubmit={(data) => updateTask({ id: taskId, data })}
				>
					<FormField label="Новое название">
						<TextInput
							placeholder="Имя клиента"
							className="w-full"
							name="title"
							control={form.control}
						/>
					</FormField>
				</FormWrapper>
			</BaseDialogWrapper>
		);
	},
);

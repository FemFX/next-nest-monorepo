import { Form, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateTaskEntity } from '@manage-easy/sdk/hooks/tasksEntities';
import { TaskableEntity } from '@manage-easy/sdk/types';

import { ContactsList } from '@/app-configuration/lists/contacts-list';
import { z } from 'zod';

export function CreateContactTaskForm({
	taskId,
	onSuccess,
}: {
	taskId: number;
	onSuccess?: () => void;
}) {
	const form = useForm({
		resolver: zodResolver(
			z.object({
				id: z.number(),
			}),
		),
		mode: 'onChange',
	});

	const { mutateAsync: createContactTask } = useCreateTaskEntity({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<Form
			className="w-full"
			form={form}
			onSubmit={form.handleSubmit((data) =>
				createContactTask({
					entityId: data.id,
					entityType: TaskableEntity.Contact,
					taskId,
				}),
			)}
		>
			<ContactsList
				taskId={taskId}
				name="id"
				control={form.control}
				onSubmit={form.handleSubmit((data) =>
					createContactTask({
						entityId: data.id,
						entityType: TaskableEntity.Contact,
						taskId,
					}),
				)}
			/>
			{/*<FormField required label="Пользователь" className="overflow-hidden">*/}
			{/*  <UserSelect*/}
			{/*    projectId={projectId}*/}
			{/*    numberValue*/}
			{/*    control={form.control}*/}
			{/*    name="userId"*/}
			{/*    width="max"*/}
			{/*  />*/}
			{/*</FormField>*/}
		</Form>
	);
}

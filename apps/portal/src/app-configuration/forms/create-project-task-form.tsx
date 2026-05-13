import { Form, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateTaskEntity } from '@manage-easy/sdk/hooks/tasksEntities';
import { TaskableEntity } from '@manage-easy/sdk/types';

import { ProjectsList } from '@/app-configuration/lists/projects-list';
import { z } from 'zod';

export function CreateProjectTaskForm({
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

	const { mutateAsync: createProjectTask } = useCreateTaskEntity({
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
				createProjectTask({
					entityId: data.id,
					entityType: TaskableEntity.Project,
					taskId,
				}),
			)}
		>
			<ProjectsList
				name="id"
				taskId={taskId}
				control={form.control}
				onSubmit={form.handleSubmit((data) =>
					createProjectTask({
						entityId: data.id,
						entityType: TaskableEntity.Project,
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

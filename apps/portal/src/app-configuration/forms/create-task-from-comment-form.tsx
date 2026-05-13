import { zodResolver } from '@manage-easy/hook-forms';
import {
	DatePicker,
	FormField,
	Select,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateTaskFromComment } from '@manage-easy/sdk/hooks/tasks';
import {
	type CreateTaskDto,
	Priority,
	TaskStatus,
} from '@manage-easy/sdk/types';

import { createTaskDtoSchema } from '@manage-easy/sdk/zod';

import { priorityOptions } from '@/app-configuration/mappers/priority';
import { taskStatusOptions } from '@/app-configuration/mappers/task-status';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { UserSelect } from '../form-controls-hooked/user';

export function CreateTaskFromCommentForm({
	onSuccess,
	description,
	commentId,
	taskId,
}: {
	onSuccess?: () => void;
	commentId: number;
	taskId: number;
	description: string | null;
}) {
	const form = useForm<CreateTaskDto>({
		resolver: zodResolver(createTaskDtoSchema),
		mode: 'onChange',
		defaultValues: {
			description,
			status: TaskStatus.Open,
			priority: Priority.Normal,
			coAssigneeIds: [],
			observerIds: [],
			entities: [],
		},
	});

	const assigneeId = form.watch('assigneeId');
	const coAssigneeIds = form.watch('coAssigneeIds') ?? [];
	const observerIds = form.watch('observerIds') ?? [];

	const { mutateAsync: createTask } = useCreateTaskFromComment({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});
	return (
		<FormWrapper
			form={form}
			onSubmit={async (data) => {
				await createTask({ commentId, data });
			}}
		>
			<div className="grid gap-4 md:grid-cols-3">
				<FormField label="Статус">
					<Select
						control={form.control}
						name="status"
						options={taskStatusOptions.filter(
							(e) => e.value !== 'Done' && e.value !== 'Completed',
						)}
					/>
				</FormField>
				<FormField label="Приоритет">
					<Select
						control={form.control}
						name="priority"
						options={priorityOptions}
					/>
				</FormField>
				<FormField label="Дедлайн">
					<DatePicker
						control={form.control}
						name="dueDate"
						className="w-full"
					/>
				</FormField>
			</div>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание">
				<TextArea
					control={form.control}
					minRows={4}
					name="description"
					placeholder="Введите описание"
				/>
			</FormField>
			<div className="grid gap-4 md:grid-cols-3">
				<FormField label="Исполнитель" className="overflow-hidden">
					<UserSelect
						placeholder="Выберите исполнителя"
						excludeIDs={[...coAssigneeIds, ...observerIds]}
						numberValue
						control={form.control}
						name="assigneeId"
						excludeMe
						width="max"
					/>
				</FormField>
				<FormField label="Соисполнители" className="overflow-hidden">
					<UserSelect
						placeholder="Выберите соисполнителей"
						excludeIDs={[...(assigneeId ? [assigneeId] : []), ...observerIds]}
						numberValue
						multiple
						control={form.control}
						name="coAssigneeIds"
						excludeMe
						width="max"
					/>
				</FormField>
				<FormField label="Наблюдатели" className="overflow-hidden">
					<UserSelect
						placeholder="Выберите наблюдателей"
						excludeIDs={[...(assigneeId ? [assigneeId] : []), ...coAssigneeIds]}
						numberValue
						multiple
						control={form.control}
						name="observerIds"
						excludeMe
						width="max"
					/>
				</FormField>
			</div>
		</FormWrapper>
	);
}

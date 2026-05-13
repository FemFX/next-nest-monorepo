import { zodResolver } from '@manage-easy/hook-forms';
import {
	DatePicker,
	FormField,
	Select,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateTask } from '@manage-easy/sdk/hooks/tasks';
import {
	type CreateTaskDto,
	Priority,
	TaskStatus,
	TaskableEntity,
} from '@manage-easy/sdk/types';
import type { CreateTaskRelationDto } from '@manage-easy/sdk/types';
import { createTaskDtoSchema } from '@manage-easy/sdk/zod';

import { priorityOptions } from '@/app-configuration/mappers/priority';
import { taskStatusOptions } from '@/app-configuration/mappers/task-status';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { Divider } from '@gravity-ui/uikit';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { UserSelect } from '../form-controls-hooked/user';
import { ProjectSelect } from '../form-controls/project';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);

export function CreateTaskForm({
	onSuccess,
	entity,
	initial,
}: {
	onSuccess?: () => void;
	initial?: CreateTaskDto;
	entity?: Omit<CreateTaskRelationDto, 'order'>;
}) {
	const form = useForm<CreateTaskDto>({
		resolver: zodResolver(createTaskDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			description: '',
			entities: entity ? [entity] : [],
			status: TaskStatus.Open,
			priority: Priority.Normal,
			coAssigneeIds: [],
			observerIds: [],
		},
	});
	const [projectId, setProjectId] = useState<number | null>(null);
	const [description, setDescription] = useState('');

	const assigneeId = form.watch('assigneeId');
	const coAssigneeIds = form.watch('coAssigneeIds') ?? [];
	const observerIds = form.watch('observerIds') ?? [];

	const { mutateAsync: createTask } = useCreateTask({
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
				await createTask({ data: { ...data, description } });
			}}
		>
			<FormField label="Статус">
				<Select
					control={form.control}
					name="status"
					options={taskStatusOptions.filter(
						(e) => e.value !== 'Done' && e.value !== 'Completed',
					)}
				/>
			</FormField>
			<FormField label="Дедлайн">
				<div className="flex items-center gap-4">
					<DatePicker
						control={form.control}
						name="dueDate"
						className="w-full"
					/>
					<Select
						control={form.control}
						name="priority"
						options={priorityOptions}
						label="Приоритет: "
					/>
				</div>
			</FormField>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание задачи" direction="column">
				<MarkdownEditor
					className="rounded-[12px] !border !border-black/10 p-2"
					defaultValue={description ?? ''}
					onChange={setDescription}
				/>
			</FormField>
			{!entity && (
				<FormField label="Проект">
					<ProjectSelect
						placeholder="Выберите проект"
						hasClear
						value={projectId}
						onUpdate={(e) => {
							setProjectId(e);
							form.setValue(
								'entities',
								e ? [{ entityType: TaskableEntity.Project, entityId: e }] : [],
							);
						}}
					/>
				</FormField>
			)}
			<Divider />
			<FormField label="Исполнитель" className="overflow-hidden">
				<UserSelect
					placeholder="Выберите"
					excludeIDs={[...coAssigneeIds, ...observerIds]}
					numberValue
					control={form.control}
					onUpdate={(e) => {
						if (e == null) {
							console.log(e);
							form.setValue('assigneeId', undefined, {
								shouldValidate: true,
							});
						}
					}}
					name="assigneeId"
					excludeMe
					width="max"
					hasClear
				/>
			</FormField>
			<FormField label="Соисполнители" className="overflow-hidden">
				<UserSelect
					placeholder="Выберите"
					excludeIDs={[...(assigneeId ? [assigneeId] : []), ...observerIds]}
					numberValue
					multiple
					control={form.control}
					name="coAssigneeIds"
					excludeMe
					width="max"
					hasClear
				/>
			</FormField>
			<FormField label="Наблюдатели" className="overflow-hidden">
				<UserSelect
					placeholder="Выберите"
					excludeIDs={[...(assigneeId ? [assigneeId] : []), ...coAssigneeIds]}
					numberValue
					multiple
					control={form.control}
					name="observerIds"
					excludeMe
					width="max"
					hasClear
				/>
			</FormField>
		</FormWrapper>
	);
}

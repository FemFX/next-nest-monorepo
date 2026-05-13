import { priorityOptions } from '@/app-configuration/mappers/priority';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { zodResolver } from '@manage-easy/hook-forms';
import {
	DatePicker,
	FormField,
	Select,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';
import {
	type ArchitecturalProjectEntity,
	ArchitecturalProjectStatus,
	type CreateArchitecturalProjectDto,
	Priority,
} from '@manage-easy/sdk/types';
import { createArchitecturalProjectDtoSchema } from '@manage-easy/sdk/zod';
import { useRouter } from 'next/navigation';

import { routes } from '@/lib/routes';
import { architecturalProjectStatusOptions } from '../mappers/architectural-project-status';

export function CreateArchitecturalProjectForm({
	onSuccess,
	shouldRedirect = false,
}: {
	onSuccess?: (data?: ArchitecturalProjectEntity) => void;
	shouldRedirect?: boolean;
}) {
	const router = useRouter();
	const form = useForm<CreateArchitecturalProjectDto>({
		resolver: zodResolver(createArchitecturalProjectDtoSchema),
		mode: 'onChange',
		defaultValues: {
			priority: Priority.Normal,
			status: ArchitecturalProjectStatus.Draft,
			isArchived: false,
			contractDuration: 0,
			contractAmount: 0.0,
		},
	});

	const { mutateAsync: createProject } = useCreateArchitecturalProject({
		mutation: {
			onSuccess: (data) => {
				onSuccess?.(data);
				form.reset();
				if (shouldRedirect) {
					return router.push(routes.architecturalProject(data.id));
				}
			},
		},
	});

	return (
		<FormWrapper form={form} onSubmit={(data) => createProject({ data })}>
			<FormField label="Статус">
				<Select
					control={form.control}
					name="status"
					options={architecturalProjectStatusOptions}
				/>
			</FormField>
			<FormField label="Крайний срок">
				<div className="flex items-center gap-4">
					<DatePicker
						control={form.control}
						name="deadline"
						className="w-full"
					/>
					<Select
						label="Приоритет"
						control={form.control}
						name="priority"
						options={priorityOptions}
					/>
				</div>
			</FormField>
			<FormField required label="Название">
				<TextInput control={form.control} name="title" />
			</FormField>
			<FormField label="Описание">
				<TextArea control={form.control} name="description" minRows={3} />
			</FormField>
			{/*<div className="grid gap-4 md:grid-cols-2">*/}
			{/*	<FormField label="Материал" required>*/}
			{/*		<Select*/}
			{/*			control={form.control}*/}
			{/*			name="material"*/}
			{/*			options={materialOptions}*/}
			{/*		/>*/}
			{/*	</FormField>*/}
			{/*	<FormField label="Этажность" required>*/}
			{/*		<Select*/}
			{/*			control={form.control}*/}
			{/*			name="storey"*/}
			{/*			options={storeyOptions}*/}
			{/*		/>*/}
			{/*	</FormField>*/}
			{/*</div>*/}
		</FormWrapper>
	);
}

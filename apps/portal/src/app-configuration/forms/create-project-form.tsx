import {
	DatePicker,
	NumberInput,
	Select,
	zodResolver,
} from '@manage-easy/hook-forms';
import { FormField, TextArea, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateProject } from '@manage-easy/sdk/hooks/projects';
import {
	CreateProjectDto,
	Priority,
	ProjectEntity,
} from '@manage-easy/sdk/types';
import { createProjectDtoSchema } from '@manage-easy/sdk/zod';
import { useRouter } from 'next/navigation';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { priorityOptions } from '@/app-configuration/mappers/priority';
import { routes } from '@/lib/routes';

export function CreateProjectForm({
	onSuccess,
	shouldRedirect = false,
}: {
	onSuccess?: (data: ProjectEntity) => void;
	shouldRedirect?: boolean;
}) {
	const router = useRouter();
	const form = useForm<CreateProjectDto>({
		resolver: zodResolver(createProjectDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			description: '',
			priority: Priority.Normal,
		},
	});

	const { mutateAsync: createProject } = useCreateProject({
		mutation: {
			onSuccess: (data) => {
				onSuccess?.(data);
				form.reset();
				if (shouldRedirect) {
					return router.push(routes.constructionProject(data.id));
				}
			},
		},
	});

	return (
		<FormWrapper form={form} onSubmit={(data) => createProject({ data })}>
			<FormField label="Крайний срок">
				<div className="flex items-center gap-4">
					<DatePicker
						control={form.control}
						name="deadline"
						className="w-full"
					/>
					<Select
						control={form.control}
						name="priority"
						options={priorityOptions}
						label="Приоритет"
					/>
				</div>
			</FormField>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Арми 250 (Истра) Иванов"
				/>
			</FormField>
			<FormField label="Описание">
				<TextArea
					control={form.control}
					name="description"
					minRows={3}
					placeholder="Примечание к проекту..."
				/>
			</FormField>
			<FormField label="Адрес">
				<TextInput
					control={form.control}
					name="address"
					placeholder="г. Москва"
				/>
			</FormField>
			<FormField label="Кадастровый номер">
				<TextInput
					control={form.control}
					name="cadastralNumber"
					placeholder="55:3333:555:666"
				/>
			</FormField>
			<FormField label="Координаты">
				<div className="flex items-center gap-4">
					<NumberInput
						control={form.control}
						name="latitude"
						placeholder="60"
						label="Долгота"
					/>
					<NumberInput
						control={form.control}
						name="longitude"
						placeholder="30"
						label="Широта"
					/>
				</div>
			</FormField>
			{/*<FormField required label="Архитектурный проект">*/}
			{/*	<ArchitecturalProjectSelect*/}
			{/*		onSuccess={(data) => {*/}
			{/*			if (data) {*/}
			{/*				form.setValue('architecturalProjectId', data.id);*/}
			{/*			}*/}
			{/*		}}*/}
			{/*		control={form.control}*/}
			{/*		name="architecturalProjectId"*/}
			{/*	/>*/}
			{/*</FormField>*/}
			{/* <div className="grid grid-cols-2 gap-4">
        <FormField label="Материал" required>
          <Select
            control={form.control}
            name="material"
            options={materialOptions}
          />
        </FormField>
        <FormField label="Этажность" required>
          <Select
            control={form.control}
            name="storey"
            options={storeyOptions}
          />
        </FormField>
      </div>
      <FormField label="Архитектурный проект">
        <ArchitecturalProjectSelect
          control={form.control}
          name="architecturalProjectId"
        />
      </FormField>
      <div className="grid grid-cols-3 gap-4">
        <FormField label="Расстояние от МКАД">
          <NumberInput control={form.control} name="distanceFromMKAD" />
        </FormField>
      </div> */}
		</FormWrapper>
	);
}

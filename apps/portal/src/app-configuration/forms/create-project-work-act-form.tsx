import { DatePicker, TextInput, zodResolver } from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { CreateWorkActDto, CreateWorkActItemDto } from '@manage-easy/sdk/types';
import { createWorkActDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { useCreateWorkAct } from '@manage-easy/sdk/hooks/workActs';

export function CreateProjectWorkActForm({
	onSuccess,
	projectId,
	items,
}: {
	onSuccess?: () => void;
	projectId: number;
	items: CreateWorkActItemDto[];
}) {
	const form = useForm<CreateWorkActDto>({
		resolver: zodResolver(createWorkActDtoSchema),
		mode: 'onChange',
		defaultValues: {
			projectId,
			items,
			attachments: [],
		},
	});

	const { mutateAsync: createProjectWorkAct } = useCreateWorkAct({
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
			onSubmit={(data) =>
				createProjectWorkAct({
					data,
				})
			}
		>
			{/* <FormField required label="Название">
				<TextInput control={form.control} name="title" />
			</FormField> */}
			<FormField label="Примечание">
				<TextInput control={form.control} name="comment" />
			</FormField>
			<FormField label="Дата">
				<DatePicker control={form.control} name="date" />
			</FormField>
		</FormWrapper>
	);
}

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextArea, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateFolder } from '@manage-easy/sdk/hooks/folders';
import type { CreateFolderDto } from '@manage-easy/sdk/types';
import { createFolderDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function CreateFolderForm({
	parentId,
	onSuccess,
}: {
	parentId?: number;
	onSuccess?: () => void;
}) {
	const form = useForm<CreateFolderDto>({
		resolver: zodResolver(createFolderDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
		},
	});

	const { mutateAsync: createFolder } = useCreateFolder({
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
			onSubmit={(data) => createFolder({ data: { ...data, parentId } })}
		>
			<FormField label="Название" required direction="column">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание" direction="column">
				<TextArea
					control={form.control}
					name="description"
					minRows={3}
					placeholder="Введите описание"
				/>
			</FormField>
		</FormWrapper>
	);
}

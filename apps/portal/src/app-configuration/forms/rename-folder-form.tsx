import type React from 'react';

import { zodResolver } from '@manage-easy/hook-forms';
import { Form, SubmitButton, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateFolder } from '@manage-easy/sdk/hooks/folders';
import { z } from 'zod';

const RenameSchema = z.object({
	title: z.string().min(1),
});

interface RenameFolderFormProps {
	initialTitle: string;
	folderId: number;
	onClose: () => void;
}

export const RenameFolderForm: React.FC<RenameFolderFormProps> = ({
	initialTitle,
	folderId,
	onClose,
}) => {
	const { mutateAsync: updateFolder } = useUpdateFolder({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onClose();
			},
		},
	});

	const form = useForm<z.infer<typeof RenameSchema>>({
		resolver: zodResolver(RenameSchema),
		mode: 'onChange',
		defaultValues: {
			title: initialTitle,
		},
	});

	return (
		<Form
			className="flex flex-col gap-4"
			form={form}
			onSubmit={form.handleSubmit(async (data) => {
				await updateFolder({ id: folderId, data: { title: data.title } });
				onClose();
			})}
		>
			<TextInput
				control={form.control}
				name="title"
				placeholder="Введите название"
			/>
			<div className="flex items-center justify-end pb-[10px]">
				<SubmitButton className="min-w-[128px]">Переименовать</SubmitButton>
			</div>
		</Form>
	);
};

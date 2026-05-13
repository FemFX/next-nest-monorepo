import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { zodResolver } from '@manage-easy/hook-forms';
import { Form, SubmitButton, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateFile } from '@manage-easy/sdk/hooks/files';
import type { UpdateFileDto } from '@manage-easy/sdk/types';
import { updateFileDtoSchema } from '@manage-easy/sdk/zod';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const RenameFileDialog = NiceModal.create<{
	title: string;
	fileId: number;
}>(({ fileId, title: initialTitle }) => {
	const modal = useModal();

	const form = useForm<Pick<UpdateFileDto, 'title'>>({
		resolver: zodResolver(updateFileDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: initialTitle,
		},
	});

	const { mutateAsync: updateFile } = useUpdateFile({
		mutation: {
			onSuccess: async () => {
				form.reset();
				await modal.hide();
			},
		},
	});

	return (
		<BaseDialogWrapper title="Переименовать файл" size="s">
			<Form
				className="flex flex-col gap-4"
				form={form}
				onSubmit={form.handleSubmit(async (data) => {
					await updateFile({ id: fileId, data: { title: data.title } });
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
		</BaseDialogWrapper>
	);
});

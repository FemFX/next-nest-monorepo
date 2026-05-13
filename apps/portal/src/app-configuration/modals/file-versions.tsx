import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { CreateButton } from '@/components/ui/create-button';
import { errorToast, successToast } from '@/lib/toaster';
import { ArrowRotateLeft } from '@gravity-ui/icons';
import { DropdownMenu, Icon, Table } from '@gravity-ui/uikit';
import { useCreateFileVersion, useGetFile } from '@manage-easy/sdk/hooks/files';
import { FileVersionEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';

export const FileVersionsModal = NiceModal.create<{ fileId: number }>(
	({ fileId }) => {
		const [isOpen, { open, close }] = useDisclosure();

		const { mutateAsync: createFiles, isPending } = useCreateFileVersion({
			mutation: {
				onSuccess: async () => {
					successToast('files-create-success', 'Файлы загружены успешно');
				},
				onError: () => {
					errorToast('files-create-error', 'Не удалось загрузить файлы');
				},
			},
		});
		const { data: file } = useGetFile(fileId);
		const modal = useModal();

		return (
			<BaseDialogWrapper title="Версии файла" size="m">
				{file && (
					<Table
						data={
							[
								{
									fileId: fileId,
									title: `${file?.title} (Текущая версия)`,
									createdAt: file?.createdAt,
								},
								...(file?.previousVersions ?? []),
							] as FileVersionEntity[]
						}
						columns={[
							{
								id: 'createdAt',
								name: 'Дата загрузки',
								template: ({ createdAt }) => formatDateDefault(createdAt),
							},
							{
								id: 'title',
								name: 'Название',
								width: '75%',
								template: ({ title }) => title,
							},

							{
								width: '10%',
								id: 'actions',
								name: '',
								template: (data, index) => (
									<DropdownMenu
										disabled={index === 0}
										items={[
											{
												iconStart: (
													<Icon
														size={16}
														data={ArrowRotateLeft}
														className="mr-1.5"
													/>
												),
												action: () =>
													createFiles({
														id: data.fileId,
														data: {
															objectId: data.object.id,
															title: data.title,
															description: data.description,
														},
													}),
												text: 'Восстановить',
											},
										]}
									/>
								),
							},
						]}
						className="overflow-x-auto! w-full! border"
					/>
				)}
				<div className="flex items-center justify-end gap-4 pb-[10px]">
					<CreateButton disabled={isPending} className="mt-4" onClick={open}>
						Загрузить новую версию
					</CreateButton>
				</div>

				<UploadManagerModal
					// allowedFileTypes={allowedFileTypes}
					isOpen={isOpen}
					onClose={close}
					options={{ multiply: false }}
					onSuccess={async (objects) => {
						const { originalFilename, id } = objects[0];
						await createFiles({
							id: fileId,
							data: {
								title: originalFilename,
								objectId: id,
							},
						});
					}}
				/>
			</BaseDialogWrapper>
		);
	},
);

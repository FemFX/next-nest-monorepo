import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { ProjectStageSelect } from '@/app-configuration/form-controls-hooked/project-stage';
import { ProjectWorkSelect } from '@/app-configuration/form-controls-hooked/project-work';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { FileCard } from '@/components/(storage)/file-card';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { FileType, mimeTypeToFileType } from '@/lib/file-type';
import { errorToast, successToast } from '@/lib/toaster';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { ActionsPanel, Checkbox, Divider } from '@gravity-ui/uikit';
import { Show } from '@manage-easy/gravity-ui-extended';
import { FormField, useForm, zodResolver } from '@manage-easy/hook-forms';
import { useCreateProjectMediaBulk } from '@manage-easy/sdk/hooks/projectMedia';
import {
	CreateManyProjectMediaDto,
	StorageObjectEntity,
} from '@manage-easy/sdk/types';
import { createManyProjectMediaDtoSchema } from '@manage-easy/sdk/zod';
import { formatFileSize } from '@manage-easy/utils';
import { Fragment, useState } from 'react';

export const UploadMediaFilesDialog = NiceModal.create<{
	objects: StorageObjectEntity[];
	projectId: number;
	folderId?: number;
	onSuccess?: () => void;
}>(({ objects, projectId, folderId, onSuccess }) => {
	const form = useForm<CreateManyProjectMediaDto>({
		resolver: zodResolver(createManyProjectMediaDtoSchema),
		mode: 'onChange',
		defaultValues: {
			data: objects.map((object) => ({
				...object,
				objectId: object.id,
				title: object.originalFilename,
				workId: undefined,
				stageId: undefined,
			})),
		},
	});
	const modal = useModal();
	const { mutateAsync: createFiles, isPending } = useCreateProjectMediaBulk({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
				successToast('files-create-success', 'Файлы загружены успешно');
				form.reset();
				return modal.hide();
			},
			onError: () => {
				errorToast('files-create-error', 'Не удалось загрузить файлы');
			},
		},
	});
	const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
	const toggleSelection = (index: number) => {
		setSelectedItems((prev) => {
			const newSet = new Set(prev);
			newSet.has(index) ? newSet.delete(index) : newSet.add(index);
			return newSet;
		});
	};
	const assignStageAndWork = ({
		stageId,
		workId,
	}: { stageId?: number; workId?: number }) => {
		form.setValue(
			'data',
			form
				.getValues('data')
				.map((item, index) =>
					selectedItems.has(index) ? { ...item, stageId, workId } : item,
				),
		);
	};
	return (
		<BaseDialogWrapper title="Выберите связь, к которой относится загруженный файл">
			<FormWrapper
				disabled={isPending}
				form={form}
				onSubmit={(data) => {
					return createFiles({
						data: {
							data: data.data.map((object, i) => ({
								workId: object.workId,
								stageId: object.stageId,
								title: objects[i].originalFilename,
								order: i + 1,
								// type: mimeTypeToFileType(object.mimeType),
								folderId: folderId ?? undefined,
								objectId: objects[i].id,
							})),
						},
					});
				}}
			>
				<div className="shadow-xs space-y-2 rounded-xl border bg-white px-4 py-3">
					{objects.map((object, index) => {
						const stageId = form.watch(`data.${index}.stageId`) ?? undefined;
						return (
							<Fragment key={object.id}>
								<div className="flex items-center justify-between gap-4">
									<div className="col-span-3 flex items-center gap-x-3">
										<FileCard
											title={object.originalFilename}
											description={formatFileSize(BigInt(object.size), true, 2)}
											type={
												object.mimeType
													? mimeTypeToFileType(object.mimeType)
													: FileType.Unknown
											}
											src={
												object.hasThumbnail
													? getStorageObjectViewUrl(`thumbnails/${object.id}`)
													: undefined
											}
											createdAt={object.uploadedAt}
										/>
									</div>
									<div className="w-full! col-span-2 flex flex-col gap-3">
										<Checkbox
											content="Выбрать"
											checked={selectedItems.has(index)}
											onChange={() => toggleSelection(index)}
										/>
										<FormField className="w-full!" label="Этап">
											<ProjectStageSelect
												onUpdate={(e) => {
													if (!e) {
														form.setValue(`data.${index}.stageId`, undefined, {
															shouldValidate: true,
														});
														form.clearErrors(`data.${index}.stageId`);
														form.setValue(`data.${index}.workId`, undefined, {
															shouldValidate: true,
														});
														form.clearErrors(`data.${index}.workId`);
													}
												}}
												hasClear
												name={`data.${index}.stageId`}
												projectId={projectId}
											/>
										</FormField>
										<FormField className="w-full!" label="Работа">
											<ProjectWorkSelect
												onUpdate={(e) => {
													if (!e) {
														form.setValue(`data.${index}.workId`, undefined, {
															shouldValidate: true,
														});
														form.clearErrors(`data.${index}.workId`);
													}
												}}
												hasClear
												name={`data.${index}.workId`}
												projectId={projectId}
												stageId={stageId}
											/>
										</FormField>
									</div>
								</div>
								{index !== objects.length - 1 && <Divider />}
							</Fragment>
						);
					})}
				</div>
				<Show when={selectedItems.size > 0}>
					<ActionsPanel
						actions={[
							{
								id: 'assign-stage-and-work',
								dropdown: {
									item: {
										text: 'Назначить',
										action: () =>
											NiceModal.show(SelectStageAndWorkModal, {
												onSuccess: assignStageAndWork,
												projectId,
											}),
									},
								},
								button: {
									props: {
										children: 'Назначить',
										onClick: () =>
											NiceModal.show(SelectStageAndWorkModal, {
												onSuccess: assignStageAndWork,
												projectId,
											}),
									},
								},
							},
						]}
					/>
				</Show>
			</FormWrapper>
		</BaseDialogWrapper>
	);
});

const SelectStageAndWorkModal = NiceModal.create<{
	onSuccess: ({
		stageId,
		workId,
	}: { stageId?: number; workId?: number }) => void;
	projectId: number;
}>(({ onSuccess, projectId }) => {
	const modal = useModal();
	const form = useForm<{ stageId?: number; workId?: number }>({
		mode: 'onChange',
	});
	const stageId = form.watch('stageId');

	return (
		<BaseDialogWrapper title="Выберите связь">
			<FormWrapper
				form={form}
				onSubmit={() => {
					const { stageId, workId } = form.getValues();

					onSuccess({ stageId, workId });
					form.reset();
					modal.hide();
				}}
			>
				<FormField label="Этап">
					<ProjectStageSelect
						onUpdate={(e) => {
							if (!e) {
								form.setValue('stageId', undefined, {
									shouldValidate: true,
								});
								form.clearErrors('stageId');
								form.setValue('workId', undefined, {
									shouldValidate: true,
								});
								form.clearErrors('workId');
							}
						}}
						hasClear
						projectId={projectId}
						control={form.control}
						name="stageId"
					/>
				</FormField>
				<FormField label="Работа">
					<ProjectWorkSelect
						onUpdate={(e) => {
							if (!e) {
								form.setValue('workId', undefined, {
									shouldValidate: true,
								});
								form.clearErrors('workId');
							}
						}}
						hasClear
						projectId={projectId}
						stageId={stageId}
						control={form.control}
						name="workId"
					/>
				</FormField>
			</FormWrapper>
		</BaseDialogWrapper>
	);
});

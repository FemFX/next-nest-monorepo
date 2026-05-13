import type { ReactNode } from 'react';

import { Pencil } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import {
	useCreateFile,
	useCreateFileVersion,
} from '@manage-easy/sdk/hooks/files';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { useUser } from '@/components/providers/session.provider';
import { getProjectDocumentationFilesQueryKey } from '@manage-easy/sdk/hooks/projectDocumentationFiles';
import { useGetProjectMembers } from '@manage-easy/sdk/hooks/projectMembers';
import { useCreateTask } from '@manage-easy/sdk/hooks/tasks';
import {
	FileEntity,
	Priority,
	TaskStatus,
	TaskableEntity,
} from '@manage-easy/sdk/types';

export type DefinitionListEditableFieldProps = {
	itemTitle: string;
	title: string;
	field?: ReactNode;
	folderId?: number;
	fileId?: number;
	projectDocumentationId: number;
	projectId: number;
	onClose?: () => void;
	onReset?: () => void;
};

export function DefinitionListFileEditableField({
	itemTitle,
	title,
	field,
	onClose,
	onReset,
	folderId,
	fileId,
	projectDocumentationId,
	projectId,
}: DefinitionListEditableFieldProps) {
	const user = useUser();
	const { data: members } = useGetProjectMembers(projectId);
	const filteredMembers = (members ?? []).filter((m) => m.userId !== user.id);
	const [isOpen, { open, close }] = useDisclosure();

	function onCloseDialog() {
		close();
		onReset?.();
		if (onClose) {
			setTimeout(() => {
				onClose();
			}, 500);
		}
	}
	const { mutateAsync: createTask } = useCreateTask();
	const createTaskMutation = (data: FileEntity) =>
		createTask({
			data: {
				title: `Загружена новая версия проектной документации (${itemTitle})`,
				description: `Пожалуйста, ознакомьтесь с новой версия проектной документации (${itemTitle})`,
				attachments: [{ title, objectId: data.object.id }],
				status: TaskStatus.Open,
				priority: Priority.Normal,
				coAssigneeIds: filteredMembers.map((m) => m.userId),
				checklists: [
					{
						title: 'Ознакомились с документацией',
						items: filteredMembers.map((m) => ({
							isChecked: false,
							title: m.user.displayName,
						})),
					},
				],
				observerIds: [],
				entities: [
					{
						entityId: projectId,
						entityType: TaskableEntity.Project,
					},
				],
			},
		});
	const { mutateAsync: createFile } = useCreateFile({
		mutation: {
			onSuccess: async (data) => {
				await createTaskMutation(data);
				onCloseDialog();
			},
		},
	});
	const { mutateAsync: createFileVersion } = useCreateFileVersion({
		mutation: {
			onSuccess: async (data) => {
				await createTaskMutation(data);
				onCloseDialog();
			},
		},
	});

	const queryClient = useQueryClient();

	return (
		<div className="flex items-center gap-[12px]">
			{field || EmptyColumnSymbol}
			<Tooltip content="Редактировать" openDelay={0}>
				<Button size="xs" view="flat-secondary" onClick={open}>
					<Icon data={Pencil} size={14} />
				</Button>
			</Tooltip>
			<UploadManagerModal
				isOpen={isOpen}
				options={{ multiply: false, maxFiles: 1 }}
				onClose={onCloseDialog}
				onSuccess={async (objects) => {
					const object = objects[0];

					if (fileId) {
						await createFileVersion({
							id: fileId,
							data: {
								title: object.originalFilename,
								objectId: object.id,
							},
						});
					} else {
						await createFile({
							data: {
								title: object.originalFilename,
								// type: mimeTypeToFileType(object.mimeType),
								folderId: folderId ?? undefined,
								objectId: object.id,
								projectDocumentationId,
							},
						});
					}
					// await createTask({
					// 	data: {
					// 		title: `Загружена новая версия проектной документации (${itemTitle})`,
					// 		description: `Пожалуйста, ознакомьтесь с новой версия проектной документации (${itemTitle})`,
					// 		attachments: [{ title, objectId: object.id }],
					// 		status: TaskStatus.Open,
					// 		priority: Priority.Normal,
					// 		coAssigneeIds: [],
					// 		observerIds: [],
					// 		entities: [
					// 			{
					// 				entityId: projectId,
					// 				entityType: TaskableEntity.Project,
					// 			},
					// 		],
					// 	},
					// });
					if (projectDocumentationId) {
						await queryClient.invalidateQueries({
							queryKey: getProjectDocumentationFilesQueryKey(projectId),
						});
					}
				}}
			/>
		</div>
	);
}

'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { BooleanColumn, DataTable, DateColumn } from '@manage-easy/data-table';

import { useAbility } from '@/lib/casl/components/ability.provider';

import { useUser } from '@/components/providers/session.provider';
import { Link } from '@/components/ui/link';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import { ClockArrowRotateLeft, Pencil, TrashBin } from '@gravity-ui/icons';
import { useGetProjectDocumentationFiles } from '@manage-easy/sdk/hooks/projectDocumentationFiles';
import { ProjectDocumentationFileEntity } from '@manage-easy/sdk/types';
import { UpdateProjectDocumentationModal } from '../modals/update-project-documentation';

const FileVersionsModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/file-versions').then(
			(e) => e.FileVersionsModal,
		),
	{ ssr: false },
);

const DeleteProjectDocumentationDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-project-documentation').then(
		(e) => e.DeleteProjectDocumentationDialog,
	),
);

export function ProjectDocumentationsDataTable({
	projectId,
}: { projectId: number }) {
	const { data, isLoading } = useGetProjectDocumentationFiles(projectId);
	const user = useUser();
	const ability = useAbility();

	return (
		<DataTable
			gridId="project-documentations"
			data={data ?? []}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Редактировать',
					// hidden: !ability.can('delete', 'ProjectMember'),
					iconStart: <Icon data={Pencil} size={15} />,
					action: () =>
						NiceModal.show(UpdateProjectDocumentationModal, {
							projectId,
							initial: row,
							documentationId: row.id,
						}),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					// hidden: !ability.can('delete', 'ProjectMember'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteProjectDocumentationDialog, {
							projectId,
							documentationId: row.id,
							title: row.title,
						}),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
				},
				{
					field: 'title',
					headerName: 'Актуальный файл',
					cellRenderer: ({ data }: { data: ProjectDocumentationFileEntity }) =>
						data.file ? (
							<div className="flex items-center gap-1.5">
								<Link
									onClick={() => {
										if (data.file) {
											return saveFile(
												getStorageObjectViewUrl(data.file.object.id),
												data.file?.title,
											);
										}
									}}
									href="#"
								>
									{data.file?.title}
								</Link>
								<Tooltip content="История изменений" openDelay={200}>
									<Button
										view="flat-action"
										onClick={() =>
											NiceModal.show(FileVersionsModal, {
												fileId: data.file?.id,
											})
										}
									>
										<Icon data={ClockArrowRotateLeft} />
									</Button>
								</Tooltip>
							</div>
						) : undefined,
				},
				{
					field: 'needBeforeStart',
					headerName: 'Нужен для старта',
					cellRenderer: BooleanColumn,
					// width: 130,
				},
				{
					field: 'createdAt',
					headerName: 'Дата создания',
					cellRenderer: DateColumn,
					// width: 130,
				},
				{
					field: 'updatedAt',
					headerName: 'Дата обновления',
					cellRenderer: DateColumn,
					// width: 130,
				},
			]}
		/>
	);
}

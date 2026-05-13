import { ProjectStageSelect } from '@/app-configuration/form-controls/project-stage';
import { ProjectWorkSelect } from '@/app-configuration/form-controls/project-work';
import { projectMediaOptions } from '@/app-configuration/mappers/project-media-type';
import { FolderTools } from '@/app/(authenticated)/storage/_components/tools';
import { useFilterContext } from '@/components/(storage)/filter.context';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { downloadZip } from '@/utils/download-zip';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import {
	ArrowDownToLine,
	ArrowLeft,
	Copy,
	CopyArrowRight,
	EllipsisVertical,
	PencilToLine,
	TrashBin,
} from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon, Select, Text } from '@gravity-ui/uikit';
import { useGetFolder } from '@manage-easy/sdk/hooks/folders';
import type { FolderTreeEntity } from '@manage-easy/sdk/types';
import { MediableEntity } from '@manage-easy/sdk/types';

const DeleteFolderDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-folder').then(
		(e) => e.DeleteFolderDialog,
	),
);
const RenameFolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/rename-folder').then(
		(e) => e.RenameFolderModal,
	),
);
const FolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/folder-manager').then(
		(e) => e.FolderModal,
	),
);

export function FolderHeader({
	folderId,
	setFolderId,
	hideBackButton,
	hideTools,
}: {
	folderId: number;
	setFolderId: (folderId: number) => void;
	hideBackButton?: boolean;
	hideTools?: boolean;
}) {
	const { data: folder, isLoading } = useGetFolder(folderId, {
		query: {
			placeholderData: (prev) => prev,
			select: (data) => ({
				id: data.id,
				title: data.title,
				parentId: data.parentId,
				isSystem: data.isSystem,
				projectMediaFilesId: data.projectMediaFilesId,
			}),
		},
	});

	return (
		<div className="flex items-center justify-between">
			<div className="flex items-center gap-[12px]">
				{folder && folderId !== 0 && !hideBackButton && (
					<FolderHeaderBackButton
						isLoading={isLoading}
						parentId={folder.parentId}
						setFolderId={setFolderId}
					/>
				)}
				<Text variant="subheader-3" className="line-clamp-2">
					{folder?.title || 'Загрузка...'}
				</Text>
				{folder?.projectMediaFilesId && (
					<FolderHeaderMediaSelect folder={folder} />
				)}
				{folderId !== 0 && folder && (
					<FolderHeaderDropdown
						folderId={folderId}
						setFolderId={setFolderId}
						folder={folder}
					/>
				)}
			</div>
			{!hideTools && (
				<div className="flex items-center gap-[12px]">
					<FolderTools folderId={folderId} />
				</div>
			)}
		</div>
	);
}

function FolderHeaderBackButton({
	parentId,
	isLoading,
	setFolderId,
}: {
	parentId: FolderTreeEntity['parentId'];
	isLoading: boolean;
	setFolderId: (folderId: number) => void;
}) {
	return (
		<Button
			size="m"
			view="flat"
			onClick={() => {
				setFolderId(parentId ?? 0);
			}}
			loading={isLoading}
		>
			<Icon data={ArrowLeft} />
		</Button>
	);
}

function FolderHeaderDropdown({
	folder,
	folderId,
	setFolderId,
}: {
	folder: {
		id: number;
		title: string;
		parentId: FolderTreeEntity['parentId'];
		isSystem: boolean;
	};
	folderId: number;
	setFolderId: (folderId: number) => void;
}) {
	const ability = useAbility();
	const item = {
		id: folder.id,
		title: folder.title,
		type: 'folder' as const,
		itemType: 'folder' as const,
	};

	return (
		<DropdownMenu
			size="l"
			items={[
				{
					iconStart: (
						<Icon className="mr-1.5" data={ArrowDownToLine} size={16} />
					),
					action: () =>
						downloadZip({ apiUrl: `folders/${folder.id}/download-zip` }),
					text: 'Скачать',
				},
				{
					iconStart: <Icon className="mr-1.5" data={PencilToLine} size={16} />,
					action: () =>
						NiceModal.show(RenameFolderModal, {
							title: folder.title,
							folderId,
						}),
					text: 'Переименовать',
					hidden: folder.isSystem,
				},
				{
					iconStart: (
						<Icon className="mr-1.5" data={CopyArrowRight} size={16} />
					),
					action: () =>
						NiceModal.show(FolderModal, {
							actionType: 'move' as const,
							moveItem: item,
							item,
							currentFolderId: folderId,
						}),
					text: 'Переместить',
					hidden: folder.isSystem,
				},
				{
					iconStart: <Icon className="mr-1.5" data={Copy} size={16} />,
					action: () =>
						NiceModal.show(FolderModal, {
							actionType: 'copy' as const,
							moveItem: item,
							item,
							currentFolderId: folderId,
						}),
					text: 'Копировать',
					hidden: folder.isSystem,
				},
				{
					iconStart: <Icon className="mr-1.5" data={TrashBin} size={16} />,
					action: () =>
						NiceModal.show(DeleteFolderDialog, {
							folderId,
							onSuccess: () => setFolderId(folder.parentId ?? 0),
						}),
					hidden: !ability.can('delete', 'Folder') || folder.isSystem,
					text: 'Удалить',
				},
			]}
			renderSwitcher={(props) => (
				<Button {...props} size="m" view="flat" className="block!">
					<Icon data={EllipsisVertical} size={16} />
				</Button>
			)}
		/>
	);
}
type Type = 'all' | 'unallocated' | MediableEntity;

function FolderHeaderMediaSelect({
	folder,
}: {
	folder:
		| {
				id: number;
				title: string;
				parentId: number;
				isSystem: boolean;
				projectMediaFilesId: number | null | undefined;
		  }
		| undefined;
}) {
	const { currentFilter, setCurrentFilter, selectedId, setSelectedId } =
		useFilterContext();
	return (
		<div className="flex gap-1">
			<Select
				value={[currentFilter]}
				onUpdate={(e) => setCurrentFilter(e[0] as Type)}
				className="min-w-[100px]!"
				width="max"
				options={[
					{
						value: 'all',
						content: 'Все',
					},
					...projectMediaOptions,
					{
						value: 'unallocated',
						content: 'Нераспределенные',
					},
				]}
			/>
			{currentFilter === 'work' && folder && folder.projectMediaFilesId && (
				<ProjectWorkSelect
					width="max"
					projectId={folder.projectMediaFilesId}
					value={selectedId ? [selectedId.toString()] : []}
					onUpdate={(values) =>
						setSelectedId(values[0] ? Number(values[0]) : null)
					}
				/>
			)}
			{currentFilter === 'stage' && folder && folder.projectMediaFilesId && (
				<ProjectStageSelect
					width="max"
					projectId={folder.projectMediaFilesId}
					onUpdate={(values) =>
						setSelectedId(values[0] ? Number(values[0]) : null)
					}
				/>
			)}
		</div>
	);
}

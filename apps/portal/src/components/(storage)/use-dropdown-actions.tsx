import { CreateMediaFileModal } from '@/app-configuration/modals/create-media-file';
import { MediaFileModal } from '@/app-configuration/modals/media-file';
import { FileType } from '@/lib/file-type';
import NiceModal from '@ebay/nice-modal-react';
import { CirclePlus, Link } from '@gravity-ui/icons';
import { DropdownMenuItem, Icon } from '@gravity-ui/uikit';
import { PathMediableEntity, StorageItemEntity } from '@manage-easy/sdk/types';
import { useCallback } from 'react';

type Item = Pick<
	StorageItemEntity,
	| 'id'
	| 'title'
	| 'isSystem'
	| 'projectWorkId'
	| 'projectStageId'
	| 'projectReportId'
> & {
	description: string;
	type: FileType | 'folder';
	src?: string;
	url: string;
};

type MenuType = 'projectMediaFiles' | 'default';

type MenuConfig = Record<MenuType, (file?: Item) => DropdownMenuItem[]>;

const defaultConfig = (projectId?: number): MenuConfig => ({
	default: () => [],
	projectMediaFiles: (file?: Item) =>
		file
			? [
					{
						action: () =>
							NiceModal.show(CreateMediaFileModal, {
								fileId: file.id,
								projectId,
							}),
						text: 'Связать',
						iconStart: <Icon className="mr-1.5" data={CirclePlus} size={16} />,
						hidden:
							(!!file.projectWorkId &&
								!!file.projectStageId &&
								!!file.projectReportId) ||
							!projectId,
					},
					{
						action: () =>
							NiceModal.show(MediaFileModal, {
								fileId: file.id,
								entityId: (file.projectStageId || file.projectWorkId) as number,
								projectId,
								entityType: file.projectStageId
									? PathMediableEntity.stages
									: PathMediableEntity.works,
							}),
						text: 'Связи',
						iconStart: <Icon className="mr-1.5" data={Link} size={16} />,
						hidden: !projectId,
						// hidden:
						// 	!file.projectWorkId &&
						// 	!file.projectStageId &&
						// 	!file.projectReportId,
					},
				]
			: [],
});

export const useDropdownMenu = ({
	type,
	projectId,
	customConfig,
}: {
	type: MenuType;
	projectId?: number;
	customConfig?: Partial<MenuConfig>;
}): { actions: (file?: Item) => DropdownMenuItem[] } => {
	const mergedConfig = useCallback(
		(file?: Item) =>
			({
				...defaultConfig(projectId),
				...customConfig,
			})[type](file),
		[customConfig, type, projectId],
	);

	return { actions: mergedConfig };
};

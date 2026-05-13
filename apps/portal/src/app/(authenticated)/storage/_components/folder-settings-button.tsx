'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Gear } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import type { FolderTreeEntity } from '@manage-easy/sdk/types';

import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const FolderSettingsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/folder-settings').then(
		(e) => e.FolderSettingsModal,
	),
);

export const FolderSettingsButton = ({
	folder,
	folderId,
}: {
	folderId: number;
	folder: Pick<
		FolderTreeEntity,
		'allowedFileTypes' | 'canCreateFiles' | 'canCreateFolders'
	>;
}) => {
	return (
		<Can I="update" a="Folder" field="settings">
			<Tooltip content="Настройки">
				<Button
					onClick={() =>
						NiceModal.show(FolderSettingsModal, { folder, folderId })
					}
					size="l"
					view="action"
				>
					<Icon data={Gear} />
				</Button>
			</Tooltip>
		</Can>
	);
};

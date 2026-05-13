'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const NewFolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-folder').then(
		(e) => e.NewFolderModal,
	),
);

export function CreateFolderButton({ parentId }: { parentId: number }) {
	return (
		<Can I="create" a="Folder">
			<CreateButton
				width="max"
				onClick={() => NiceModal.show(NewFolderModal, { parentId })}
			>
				Новая папка
			</CreateButton>
		</Can>
	);
}

import type { PropsWithChildren } from 'react';

import { Folder } from '@gravity-ui/illustrations';

import { CreateFolderButton } from '@/app-configuration/create-buttons/create-folder-button';
import { UploadFileButton } from '@/app/(authenticated)/storage/_components/upload-file-button';
import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { cn } from '@manage-easy/cn';
import { Show } from '@manage-easy/gravity-ui-extended';
import { useGetFolder } from '@manage-easy/sdk/hooks/folders';

export function StorageItemsCollectionWrapper({
	children,
	isEmpty,
	borderNone,
	className,
	illustrationHeight = 250,
	illustrationWidth,
	description = 'В этой папке ничего нет',
	folderId,
	accept,
	canCreateFiles,
	canCreateFolders,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
	folderId: number;
	canCreateFolders?: boolean;
	canCreateFiles?: boolean;
	accept?: Record<string, string[]>;
}>) {
	const { data: projectMediaFilesId } = useGetFolder(folderId, {
		query: {
			select: (data) => data.projectMediaFilesId,
		},
	});
	return (
		<WithEmptyScreen
			action={
				<div
					className={cn('grid gap-[16px]', {
						'grid-cols-2': canCreateFiles && canCreateFolders,
					})}
				>
					<Show when={canCreateFiles}>
						<UploadFileButton
							projectMediaFilesId={projectMediaFilesId}
							folderId={folderId}
							options={{
								accept,
								multiply: true,
							}}
						/>
					</Show>
					<Show when={canCreateFolders}>
						<CreateFolderButton parentId={folderId} />
					</Show>
				</div>
			}
			cover={<Folder width={illustrationWidth} height={illustrationHeight} />}
			title="Пока что здесь ничего нет"
			description={description}
			isEmpty={isEmpty}
			className={className}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}

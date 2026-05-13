import type { PropsWithChildren } from 'react';

import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { Folder } from '@gravity-ui/illustrations';
import { PathMediableEntity } from '@manage-easy/sdk/types';
import { UploadProjectMediaButton } from '../buttons/upload-media-button';

export function MediaCollectionWrapper({
	children,
	isEmpty,
	borderNone,
	className,
	illustrationHeight = 250,
	illustrationWidth,
	description = 'Файлы отсутствуют',
	folderId,
	entityId,
	entityType,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
	folderId: number;
	entityType: PathMediableEntity;
	entityId: number;
}>) {
	return (
		<WithEmptyScreen
			action={
				<UploadProjectMediaButton
					folderId={folderId}
					entityId={entityId}
					entityType={entityType}
				/>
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

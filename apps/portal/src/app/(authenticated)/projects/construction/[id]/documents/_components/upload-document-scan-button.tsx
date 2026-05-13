'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowDownToSquare } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

const UploadDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/upload-scan').then((e) => e.UploadDialog),
);

export const UploadDocumentScanButton = ({
	folderId,
	contractScanId,
	disabled,
	scanId,
	className,
}: {
	folderId: number;
	contractScanId: number;
	disabled: boolean;
	scanId?: number;
	className?: string;
}) => {
	return (
		<Tooltip content="Загрузить скан" openDelay={200}>
			<Button
				disabled={disabled}
				onClick={() =>
					NiceModal.show(UploadDialog, { folderId, contractScanId, scanId })
				}
				className={cn(className)}
			>
				<Icon data={ArrowDownToSquare} />
			</Button>
		</Tooltip>
	);
};

'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowDownToSquare } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

const UploadAgreementDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/upload-agreement-scan').then(
		(e) => e.UploadAgreementDialog,
	),
);

export const UploadAgreementScanButton = ({
	folderId,
	agreementScanId,
	disabled,
	projectId,
	scanId,
	className,
}: {
	folderId: number;
	agreementScanId: number;
	projectId: number;
	scanId?: number;
	disabled: boolean;
	className?: string;
}) => {
	return (
		<Tooltip content="Загрузить скан" openDelay={200}>
			<Button
				disabled={disabled}
				onClick={() =>
					NiceModal.show(UploadAgreementDialog, {
						folderId,
						agreementScanId,
						projectId,
						scanId,
					})
				}
				className={cn(className)}
			>
				<Icon data={ArrowDownToSquare} />
			</Button>
		</Tooltip>
	);
};

'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowDownToSquare } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ProjectAgreementEntity } from '@manage-easy/sdk/types';

const GenerateAgreementDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/generate-agreement').then(
		(e) => e.GenerateAgreementDialog,
	),
);

export function GenerateAgreementButton({
	agreement,
	className,
	disabled,
	projectId,
}: {
	agreement: ProjectAgreementEntity;
	className?: string;
	disabled: boolean;
	projectId: number;
}) {
	return (
		<Tooltip content="Сгенерировать документ" openDelay={200}>
			<Button
				disabled={disabled}
				onClick={() =>
					NiceModal.show(GenerateAgreementDialog, {
						agreementId: agreement.id,
						projectId,
					})
				}
				className={cn(className)}
			>
				<Icon data={ArrowDownToSquare} />
			</Button>
		</Tooltip>
	);
}

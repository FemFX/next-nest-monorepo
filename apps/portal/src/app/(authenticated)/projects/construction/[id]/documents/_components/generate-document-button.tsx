'use client';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowDownToSquare } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ProjectEntity } from '@manage-easy/sdk/types';

const GenerateDocumentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/generate-document').then(
		(e) => e.GenerateDocumentDialog,
	),
);

export function GenerateDocumentButton({
	project,
	className,
	disabled,
}: { project: ProjectEntity; className?: string; disabled: boolean }) {
	return (
		<Tooltip content="Сгенерировать документ" openDelay={200}>
			<Button
				disabled={disabled}
				onClick={() =>
					NiceModal.show(GenerateDocumentDialog, { projectId: project.id })
				}
				className={cn(className)}
			>
				<Icon data={ArrowDownToSquare} />
			</Button>
		</Tooltip>
	);
}

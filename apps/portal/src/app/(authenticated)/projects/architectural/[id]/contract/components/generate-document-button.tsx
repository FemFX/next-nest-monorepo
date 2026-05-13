'use client';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowDownToSquare } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';

const GenerateArchitecturalDocumentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/generate-architectural-document').then(
		(e) => e.GenerateArchitecturalDocumentDialog,
	),
);

export function GenerateDocumentButton({
	project,
	className,
	disabled,
}: {
	project: ArchitecturalProjectEntity;
	className?: string;
	disabled: boolean;
}) {
	return (
		<Tooltip content="Сгенерировать документ" openDelay={200}>
			<Button
				disabled={disabled}
				onClick={() =>
					NiceModal.show(GenerateArchitecturalDocumentDialog, {
						projectId: project.id,
					})
				}
				className={cn(className)}
			>
				<Icon data={ArrowDownToSquare} />
			</Button>
		</Tooltip>
	);
}

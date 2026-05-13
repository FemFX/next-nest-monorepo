'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateProjectReportModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-report').then(
		(e) => e.CreateProjectReportModal,
	),
);

export function CreateProjectReportButton({
	projectId,
}: {
	projectId: number;
}) {
	return (
		<CreateButton
			onClick={() => NiceModal.show(CreateProjectReportModal, { projectId })}
		>
			Новый отчет
		</CreateButton>
	);
}

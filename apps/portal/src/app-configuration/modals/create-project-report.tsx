import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateReportForm } from '@/app-configuration/forms/create-project-report-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateProjectReportModal = NiceModal.create(
	({ projectId }: { projectId: number }) => {
		const modal = useModal();

		return (
			<BaseDialogWrapper title="Новый отчет">
				<CreateReportForm projectId={projectId} onSuccess={modal.hide} />
			</BaseDialogWrapper>
		);
	},
);

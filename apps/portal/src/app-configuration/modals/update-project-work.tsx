import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UpdateProjectWorkForm } from '../forms/update-project-work-form';

export const UpdateProjectWorkModal = NiceModal.create<{
	workId: number;
	workTitle: string;
	projectId: number;
	isOverhead: boolean;
}>(({ workId, workTitle, projectId, isOverhead }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title={workTitle}>
			<UpdateProjectWorkForm
				projectId={projectId}
				workId={workId}
				isOverhead={isOverhead}
				onClose={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

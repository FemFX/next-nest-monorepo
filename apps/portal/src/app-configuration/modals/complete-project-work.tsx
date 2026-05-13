import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CompleteProjectWorkForm } from '../forms/complete-project-work-form';

export const CompleteProjectWorkModal = NiceModal.create<{
	onSuccess?: () => void;
	workId: number;
	projectId: number;
	defaultValue: Date;
}>(({ onSuccess, workId, defaultValue, projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Принять работу">
			<CompleteProjectWorkForm
				workId={workId}
				projectId={projectId}
				defaultValue={defaultValue}
				onSuccess={async () => {
					onSuccess?.();
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

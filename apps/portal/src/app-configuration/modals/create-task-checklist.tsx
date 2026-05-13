import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateTaskChecklistForm } from '@/app-configuration/forms/create-task-checklist-form';

import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const CreateTaskChecklistModal = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		return (
			<BaseDialogWrapper size="m" title="Добавить чек-лист">
				<CreateTaskChecklistForm taskId={taskId} onSuccess={modal.hide} />
			</BaseDialogWrapper>
		);
	},
);

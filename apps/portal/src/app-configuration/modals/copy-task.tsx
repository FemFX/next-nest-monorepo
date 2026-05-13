import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CreateTaskDto } from '@manage-easy/sdk/types';
import { CopyTaskForm } from '../forms/copy-task-form';

export const CopyTaskDialog = NiceModal.create<{
	taskId: number;
	initial: CreateTaskDto;
}>(({ taskId, initial }) => {
	const modal = useModal();
	return (
		<BaseDialogWrapper title={`Копирование задачи №${taskId}`}>
			<CopyTaskForm initial={initial} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});

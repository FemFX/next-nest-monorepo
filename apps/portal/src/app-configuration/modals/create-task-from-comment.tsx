import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CreateTaskFromCommentForm } from '../forms/create-task-from-comment-form';

export const CreateTaskFromCommentDialog = NiceModal.create<{
	commentId: number;
	taskId: number;
	description: string | null;
}>(({ commentId, taskId, description }) => {
	const modal = useModal();
	return (
		<BaseDialogWrapper title="Новая задача">
			<CreateTaskFromCommentForm
				commentId={commentId}
				taskId={taskId}
				description={description}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CommentProjectWorkForm } from '../forms/comment-project-work-form';

export const CommentProjectWorkModal = NiceModal.create<{
	comment: string;
	workId: number;
	projectId: number;
}>(({ comment: initialComment, workId, projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Добавить примечание" size="s">
			<CommentProjectWorkForm
				initialComment={initialComment}
				workId={workId}
				projectId={projectId}
				onClose={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

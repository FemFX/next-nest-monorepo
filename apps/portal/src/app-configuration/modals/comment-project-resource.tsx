import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CommentProjectResourceForm } from '../forms/comment-project-resource-form';

export const CommentProjectResourceModal = NiceModal.create<{
	comment: string;
	resourceId: number;
	projectId: number;
}>(({ comment: initialComment, resourceId, projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Добавить примечание" size="s">
			<CommentProjectResourceForm
				initialComment={initialComment}
				resourceId={resourceId}
				projectId={projectId}
				onClose={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

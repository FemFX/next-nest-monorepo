import NiceModal, { useModal } from '@ebay/nice-modal-react';
import {
	getCommentsQueryKey,
	useDeleteComment,
} from '@manage-easy/sdk/hooks/comments';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { CommentableEntity } from '@manage-easy/sdk/types';
import { useQueryClient } from '@tanstack/react-query';

export const DeleteCommentDialog = NiceModal.create<{
	commentId: number;
	entityId: number;
	entityType: CommentableEntity;
}>(({ commentId, entityId, entityType }) => {
	const modal = useModal();
	const queryClient = useQueryClient();
	const { mutateAsync: deleteComment, isPending } = useDeleteComment({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить комментарий?"
			onSuccess={async () => {
				await deleteComment({ id: commentId });
				await queryClient.invalidateQueries({
					queryKey: getCommentsQueryKey({ entityId, entityType }),
				});
			}}
			isLoading={isPending}
		/>
	);
});

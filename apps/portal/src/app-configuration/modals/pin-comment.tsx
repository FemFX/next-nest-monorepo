import NiceModal, { useModal } from '@ebay/nice-modal-react';
import {
	getCommentsQueryKey,
	useUpdateComment,
} from '@manage-easy/sdk/hooks/comments';
import type { CommentableEntity } from '@manage-easy/sdk/types';
import { useQueryClient } from '@tanstack/react-query';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const PinCommentDialog = NiceModal.create<{
	commentId: number;
	isPinned: boolean;
	entityId?: number;
	entityType?: CommentableEntity;
}>(({ commentId, isPinned, entityId, entityType }) => {
	const modal = useModal();
	const queryClient = useQueryClient();
	const { mutateAsync: updateComment, isPending } = useUpdateComment({
		mutation: {
			onSuccess: async () => {
				await modal.hide();
				if (entityId && entityType) {
					await queryClient.invalidateQueries({
						queryKey: getCommentsQueryKey({ entityId, entityType }),
					});
				}
			},
		},
	});

	return (
		<BaseConfirmDialog
			message={`Вы действительно хотите ${!isPinned ? 'открепить' : 'закрепить'} комментарий?`}
			onSuccess={() => updateComment({ id: commentId, data: { isPinned } })}
			isLoading={isPending}
		/>
	);
});

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteAttachment } from '@manage-easy/sdk/hooks/attachments';
import { getCommentsQueryKey } from '@manage-easy/sdk/hooks/comments';
import type { CommentableEntity } from '@manage-easy/sdk/types';
import { useQueryClient } from '@tanstack/react-query';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteAttachmentDialog = NiceModal.create<{
	attachmentId: number;
	entityId?: number;
	entityType?: CommentableEntity;
}>(({ attachmentId, entityId, entityType }) => {
	const modal = useModal();
	const queryClient = useQueryClient();
	const { mutateAsync: deleteAttachment, isPending } = useDeleteAttachment({
		mutation: {
			onSuccess: async () => {
				if (entityId && entityType) {
					await queryClient.invalidateQueries({
						queryKey: getCommentsQueryKey({ entityId, entityType }),
					});
				}
				await modal.hide();
			},
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить вложение?"
			onSuccess={() => deleteAttachment({ id: attachmentId })}
			isLoading={isPending}
		/>
	);
});

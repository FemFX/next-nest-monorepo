import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import {
	getProjectDocumentationFilesQueryKey,
	useDeleteProjectDocumentationFile,
} from '@manage-easy/sdk/hooks/projectDocumentationFiles';
import { useQueryClient } from '@tanstack/react-query';

export const DeleteProjectDocumentationDialog = NiceModal.create<{
	projectId: number;
	documentationId: number;
	title: string;
}>(({ documentationId, projectId, title }) => {
	const queryClient = useQueryClient();
	const modal = useModal();

	const { mutateAsync: deleteProjectDocumentation, isPending } =
		useDeleteProjectDocumentationFile({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectDocumentationFilesQueryKey(projectId),
					});
					await modal.hide();
				},
			},
		});

	return (
		<BaseConfirmDialog
			message={`Вы действительно хотите удалить документацию "${title}"?`}
			onSuccess={() => deleteProjectDocumentation({ id: documentationId })}
			isLoading={isPending}
		/>
	);
});

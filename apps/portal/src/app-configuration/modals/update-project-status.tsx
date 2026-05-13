import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useUpdateProject } from '@manage-easy/sdk/hooks/projects';
import type { ProjectStatus } from '@manage-easy/sdk/types';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const UpdateProjectStatusDialog = NiceModal.create<{
	projectId: number;
	status: ProjectStatus;
	onSuccess?: () => void;
}>(({ projectId, status, onSuccess }) => {
	const modal = useModal();

	const { mutateAsync: updateProject, isPending } = useUpdateProject({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
				await modal.hide();
			},
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите обновить статус проекта?"
			onSuccess={() => updateProject({ id: projectId, data: { status } })}
			isLoading={isPending}
		/>
	);
});

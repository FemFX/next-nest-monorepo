import NiceModal, { useModal } from '@ebay/nice-modal-react';
import {
	getArchitecturalProjectsQueryKey,
	useUnlinkArchitecturalProject,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { BaseConfirmDialog } from './_base/base-confirm-dialog';

export const UnlinkArchitecturalProjectModal = NiceModal.create<{
	projectId: number;
	architecturalProjectId: number;
}>(({ projectId, architecturalProjectId }) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const modal = useModal();

	const { mutateAsync: unlinkArchitecturalProject, isPending } =
		useUnlinkArchitecturalProject({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getArchitecturalProjectsQueryKey({
							projectId,
							isArchived: false,
						}),
					});
					router.replace(`/projects/construction/${projectId}/design`);
					return modal.hide();
				},
			},
		});

	return (
		<BaseConfirmDialog
			message="Отвязать архитектурный проект?"
			onSuccess={() =>
				unlinkArchitecturalProject({
					id: architecturalProjectId,
					data: { projectId },
				})
			}
			isLoading={isPending}
		/>
	);
});

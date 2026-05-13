import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { LinkArchitecturalProjectForm } from '../forms/link-architectural-project-form';

export const LinkArchitecturalProjectModal = NiceModal.create<{
	projectId: number;
	excludeIds: number[];
}>(({ projectId, excludeIds }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Привязать архитектурный проект" size="s">
			<LinkArchitecturalProjectForm
				excludeIds={excludeIds}
				projectId={projectId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

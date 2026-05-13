import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { CreateArchitecturalProjectForm } from '../forms/create-architectural-project-form';

export const CreateArchitecturalProjectModal = NiceModal.create<{
	shouldRedirect?: boolean;
	onSuccess?: (data?: ArchitecturalProjectEntity) => void;
}>(({ shouldRedirect, onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новый архитектурный проект">
			<CreateArchitecturalProjectForm
				shouldRedirect={shouldRedirect}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

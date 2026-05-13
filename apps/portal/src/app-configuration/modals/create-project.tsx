import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ProjectEntity } from '@manage-easy/sdk/types';

import { CreateProjectForm } from '@/app-configuration/forms/create-project-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateProjectModal = NiceModal.create<{
	shouldRedirect?: boolean;
	onSuccess?: (data?: ProjectEntity) => void;
}>(({ shouldRedirect, onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новый проект" size="m">
			<CreateProjectForm
				shouldRedirect={shouldRedirect}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

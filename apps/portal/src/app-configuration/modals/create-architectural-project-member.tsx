import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog } from '@gravity-ui/uikit';

import { CreateArchitecturalProjectMemberForm } from '../forms/create-architectural-project-member-form';

export const CreateArchitecturalProjectMemberModal = NiceModal.create<{
	architecturalProjectId: number;
}>(({ architecturalProjectId }) => {
	const modal = useModal();

	return (
		<Dialog
			open={modal.visible}
			onClose={modal.hide}
			hasCloseButton={false}
			size="m"
		>
			<CreateArchitecturalProjectMemberForm
				architecturalProjectId={architecturalProjectId}
				onSuccess={modal.hide}
			/>
		</Dialog>
	);
});

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog } from '@gravity-ui/uikit';

import { CreateProjectMemberForm } from '@/app-configuration/forms/create-project-member-form';

export const CreateProjectMemberModal = NiceModal.create<{ projectId: number }>(
	({ projectId }) => {
		const modal = useModal();

		return (
			<Dialog
				open={modal.visible}
				onClose={modal.hide}
				hasCloseButton={false}
				size="m"
			>
				<CreateProjectMemberForm projectId={projectId} onSuccess={modal.hide} />
			</Dialog>
		);
	},
);

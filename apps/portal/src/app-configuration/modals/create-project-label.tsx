import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ProjectLabelEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CreateProjectLabelForm } from '../forms/create-project-label-form';

export const CreateLabelModal = NiceModal.create<{
	onSuccess?: (data: ProjectLabelEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Новая метка">
			<CreateProjectLabelForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

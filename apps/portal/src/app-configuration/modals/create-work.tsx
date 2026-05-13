import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { WorkEntity } from '@manage-easy/sdk/types';

import { CreateWorkForm } from '@/app-configuration/forms/create-work-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateWorkModal = NiceModal.create<{
	onSuccess?: (data?: WorkEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Новая Работа">
			<CreateWorkForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

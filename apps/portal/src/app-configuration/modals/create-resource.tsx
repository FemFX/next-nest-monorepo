import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ResourceEntity } from '@manage-easy/sdk/types';

import { CreateResourceForm } from '@/app-configuration/forms/create-resource-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateResourceModal = NiceModal.create<{
	onSuccess?: (data?: ResourceEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новый ресурс" size="m">
			<CreateResourceForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

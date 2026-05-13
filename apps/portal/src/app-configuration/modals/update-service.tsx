import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ServiceEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UpdateServiceForm } from '../forms/update-service-form';

export const UpdateServiceModal = NiceModal.create<{
	onSuccess?: (data?: ServiceEntity) => void;
	initial: ServiceEntity;
}>(({ onSuccess, initial }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Обновить сервис">
			<UpdateServiceForm
				initial={initial}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ServiceEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CreateServiceForm } from '../forms/create-service-form';

export const CreateServiceModal = NiceModal.create<{
	onSuccess?: (data: ServiceEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Новый сервис">
			<CreateServiceForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

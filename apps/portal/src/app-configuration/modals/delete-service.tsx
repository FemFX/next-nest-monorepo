import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteService } from '@manage-easy/sdk/hooks/services';

export const DeleteServiceDialog = NiceModal.create<{ serviceId: number }>(
	({ serviceId }) => {
		const modal = useModal();

		const { mutateAsync: deleteService, isPending } = useDeleteService({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить сервис?"
				onSuccess={() => deleteService({ id: serviceId })}
				isLoading={isPending}
			/>
		);
	},
);

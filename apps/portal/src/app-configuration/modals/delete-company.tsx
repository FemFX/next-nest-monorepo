import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteCompanyLegalEntity } from '@manage-easy/sdk/hooks/legalEntities';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteCompanyDialog = NiceModal.create<{ companyId: number }>(
	({ companyId }) => {
		const modal = useModal();

		const { mutateAsync: deleteCompany, isPending } =
			useDeleteCompanyLegalEntity({
				mutation: {
					onSuccess: modal.hide,
				},
			});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить компанию?"
				onSuccess={() => deleteCompany({ id: companyId })}
				isLoading={isPending}
			/>
		);
	},
);

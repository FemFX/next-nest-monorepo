import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteProjectAgreementOnSpecificationLine } from '@manage-easy/sdk/hooks/projectAgreementsOnSpecificationLines';

export const DeleteAgreementOnSpecificationLineDialog = NiceModal.create<{
	agreementId: number;
	lineId: number;
}>(({ agreementId, lineId }) => {
	const modal = useModal();

	const { mutateAsync: deleteProjectAgreementOnSpecificationLine, isPending } =
		useDeleteProjectAgreementOnSpecificationLine({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить изменение?"
			onSuccess={() =>
				deleteProjectAgreementOnSpecificationLine({ agreementId, lineId })
			}
			isLoading={isPending}
		/>
	);
});

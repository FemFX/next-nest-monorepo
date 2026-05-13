import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { UpdateAgreementOnSpecificationForm } from '../forms/update-agreement-on-specification-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const UpdateAgreementOnSpecificationLineModal = NiceModal.create<{
	agreementId: number;
	lineId: number;
	initial: string;
}>(({ agreementId, lineId, initial }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Редактировать изменение">
			<UpdateAgreementOnSpecificationForm
				lineId={lineId}
				agreementId={agreementId}
				initial={initial}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

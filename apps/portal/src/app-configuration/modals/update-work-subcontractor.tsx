import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { SubcontractorOnWorkEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { EditSubcontractorOnWorkForm } from '../forms/update-work-subcontractor-form';

export const EditSubcontractorOnWorkModal = NiceModal.create<{
	subcontractorOnWork: SubcontractorOnWorkEntity;
}>(({ subcontractorOnWork }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Редактирование связи">
			<EditSubcontractorOnWorkForm
				subcontractorOnWork={subcontractorOnWork}
				onClose={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

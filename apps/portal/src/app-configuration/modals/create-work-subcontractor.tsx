import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { CreateWorkSubcontractorForm } from '../forms/create-work-subcontractor-form';

export const CreateSubcontractorOnWorkModal = NiceModal.create<{
	workId: number;
}>(({ workId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Добавление субподрядчика в работу" size="s">
			<CreateWorkSubcontractorForm workId={workId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});

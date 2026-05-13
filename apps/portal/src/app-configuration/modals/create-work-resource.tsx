import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateWorkResourceForm } from '@/app-configuration/forms/create-work-resource-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateResourceOnWorkModal = NiceModal.create<{ workId: number }>(
	({ workId }) => {
		const modal = useModal();

		return (
			<BaseDialogWrapper title="Добавление ресурса в работу" size="m">
				<CreateWorkResourceForm workId={workId} onSuccess={modal.hide} />
			</BaseDialogWrapper>
		);
	},
);

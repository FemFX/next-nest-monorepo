import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ResourceOnWorkEntity } from '@manage-easy/sdk/types';

import { EditResourceOnWorkForm } from '@/app-configuration/forms/update-work-resource-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const EditResourceOnWorkModal = NiceModal.create<{
	resourceOnWork: ResourceOnWorkEntity;
}>(({ resourceOnWork }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Редактирование связи">
			<EditResourceOnWorkForm
				resourceOnWork={resourceOnWork}
				onClose={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});

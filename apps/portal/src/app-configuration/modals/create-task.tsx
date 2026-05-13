import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { CreateTaskRelationDto } from '@manage-easy/sdk/types';

import { CreateTaskForm } from '@/app-configuration/forms/create-task-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateTaskModal = NiceModal.create<{
	entity?: Omit<CreateTaskRelationDto, 'order'>;
}>(({ entity }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Новая задача">
			<CreateTaskForm onSuccess={modal.hide} entity={entity} />
		</BaseDialogWrapper>
	);
});

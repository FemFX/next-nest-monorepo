'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { TaskLabelEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateLabelModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-task-label').then(
		(e) => e.CreateLabelModal,
	),
);

export function CreateTaskLabelButton({
	isFlat,
	onSuccess,
	size,
}: {
	isFlat?: boolean;
	onSuccess?: (data: TaskLabelEntity) => void;
	size?: ButtonSize;
}) {
	return (
		// <Can I="create" a="TaskLabel">
		// </Can>
		<CreateButton
			size={size ?? 'l'}
			view={isFlat ? 'flat-action' : 'action'}
			onClick={() => NiceModal.show(CreateLabelModal, { onSuccess })}
		>
			Новая Метка
		</CreateButton>
	);
}

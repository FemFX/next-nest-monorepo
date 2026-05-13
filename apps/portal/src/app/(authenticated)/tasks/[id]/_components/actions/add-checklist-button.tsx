'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CopyCheck } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';

const CreateTaskChecklistModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-task-checklist').then(
		(e) => e.CreateTaskChecklistModal,
	),
);

export function AddChecklistButton({ taskId }: { taskId: number }) {
	return (
		<Button
			onClick={() => NiceModal.show(CreateTaskChecklistModal, { taskId })}
			view="flat-secondary"
			size="m"
		>
			<Icon data={CopyCheck} />
			Добавить Чек-Лист
		</Button>
	);
}

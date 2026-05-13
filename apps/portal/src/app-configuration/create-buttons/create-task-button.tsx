'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { CreateTaskRelationDto } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateTaskModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-task').then(
		(e) => e.CreateTaskModal,
	),
);

export function CreateTaskButton({
	entity,
}: {
	entity?: Omit<CreateTaskRelationDto, 'order'>;
}) {
	return (
		<Can I="create" a="Task">
			<CreateButton onClick={() => NiceModal.show(CreateTaskModal, { entity })}>
				Новая задача
			</CreateButton>
		</Can>
	);
}

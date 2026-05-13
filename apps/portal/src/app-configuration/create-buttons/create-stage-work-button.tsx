'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateWorkOnStageModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-stage-work').then(
		(e) => e.CreateWorkOnStageModal,
	),
);

export function CreateStageWorkButton({ stageId }: { stageId: number }) {
	return (
		<CreateButton
			onClick={() => NiceModal.show(CreateWorkOnStageModal, { stageId })}
		>
			Добавить работу
		</CreateButton>
	);
}

'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateStageModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-stage').then(
		(e) => e.CreateStageModal,
	),
);

export function CreateStageButton() {
	return (
		<Can I="create" a="Stage">
			<CreateButton onClick={() => NiceModal.show(CreateStageModal)}>
				Новый этап
			</CreateButton>
		</Can>
	);
}

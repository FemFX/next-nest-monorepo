'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateResourceOnWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-work-resource').then(
		(e) => e.CreateResourceOnWorkModal,
	),
);

export function CreateResourceOnWorkButton({ workId }: { workId: number }) {
	return (
		<CreateButton
			onClick={() => NiceModal.show(CreateResourceOnWorkModal, { workId })}
		>
			Добавить ресурс
		</CreateButton>
	);
}

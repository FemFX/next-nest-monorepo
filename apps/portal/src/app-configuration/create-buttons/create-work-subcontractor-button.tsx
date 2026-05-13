'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateSubcontractorOnWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-work-subcontractor').then(
		(e) => e.CreateSubcontractorOnWorkModal,
	),
);

export function CreateSubcontractorOnWorkButton({
	workId,
}: {
	workId: number;
}) {
	return (
		<CreateButton
			onClick={() => NiceModal.show(CreateSubcontractorOnWorkModal, { workId })}
		>
			Новый субподрядчик
		</CreateButton>
	);
}

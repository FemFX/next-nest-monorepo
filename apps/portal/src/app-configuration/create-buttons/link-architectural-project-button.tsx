'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const LinkArchitecturalProjectModal = dynamicComponent(() =>
	import('@/app-configuration/modals/link-architectural-project').then(
		(e) => e.LinkArchitecturalProjectModal,
	),
);

export function LinkArchitecturalProjectButton({
	projectId,
	excludeIds,
}: {
	projectId: number;
	excludeIds: number[];
}) {
	return (
		// <Can I="update" a="Project">
		<CreateButton
			onClick={() =>
				NiceModal.show(LinkArchitecturalProjectModal, { projectId, excludeIds })
			}
			size="m"
			width="max"
			view="outlined-action"
		>
			Привязать арх. проект
		</CreateButton>
		// </Can>
	);
}

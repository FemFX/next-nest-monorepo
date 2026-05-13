'use client';

import NiceModal from '@ebay/nice-modal-react';

import { dynamicComponent } from '@/utils/dynamic-component';
import { Button } from '@gravity-ui/uikit';

const UnlinkArchitecturalProjectModal = dynamicComponent(() =>
	import('@/app-configuration/modals/unlink-architectural-project').then(
		(e) => e.UnlinkArchitecturalProjectModal,
	),
);

export function UnlinkArchitecturalProjectButton({
	projectId,
	architecturalProjectId,
}: {
	projectId: number;
	architecturalProjectId: number;
}) {
	return (
		// <Can I="update" a="Project">
		<Button
			size="m"
			view="outlined-danger"
			onClick={() =>
				NiceModal.show(UnlinkArchitecturalProjectModal, {
					projectId,
					architecturalProjectId,
				})
			}
		>
			Отвязать арх. проект
		</Button>
		// </Can>
	);
}

'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { ProjectStatus } from '@manage-easy/sdk/types';
import { SynchronizeUnitPriceDialog } from '../modals/synchronize-unit-price';

export const SynchronizeUnitPriceButton = ({
	projectId,
}: { projectId: number }) => {
	const { data: projectStatus } = useGetProject(projectId, {
		query: {
			select: (data) => data.status,
		},
	});
	return projectStatus === ProjectStatus.Draft ? (
		<Button
			size="l"
			view="outlined-danger"
			onClick={() => NiceModal.show(SynchronizeUnitPriceDialog, { projectId })}
		>
			Актуализировать цены
		</Button>
	) : null;
};

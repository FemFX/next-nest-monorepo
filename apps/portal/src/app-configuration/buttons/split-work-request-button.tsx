'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { LayoutSplitColumns } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';

const SplitWorkRequestModal = dynamicComponent(() =>
	import('@/app-configuration/modals/split-work-request').then(
		(e) => e.SplitWorkRequestModal,
	),
);

export function SplitWorkRequestButton({
	id,
	maxQuantity,
}: {
	id: number;
	maxQuantity: number;
}) {
	return (
		<Button
			onClick={() =>
				NiceModal.show(SplitWorkRequestModal, { workId: id, maxQuantity })
			}
			size="xs"
		>
			<Icon data={LayoutSplitColumns} />
		</Button>
	);
}

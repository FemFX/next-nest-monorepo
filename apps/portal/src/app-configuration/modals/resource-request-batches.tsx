import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import NiceModal from '@ebay/nice-modal-react';
import { Table } from '@gravity-ui/uikit';
import { ProjectResourceEntity } from '@manage-easy/sdk/types';

export const ResourceRequestBatchesModal = NiceModal.create<{
	data: ProjectResourceEntity[];
}>(({ data }) => {
	return (
		<BaseDialogWrapper title="Партии">
			<Table
				data={data}
				columns={[
					{ id: 'title', name: 'Название', template: ({ title }) => title },
					{
						id: 'quantity',
						name: 'Заказано/Всего',
						template: ({ orderedVolume, actualVolume }) =>
							`${orderedVolume.toFixed(2)} / ${actualVolume.toFixed(2)}`,
					},
				]}
			/>
		</BaseDialogWrapper>
	);
});

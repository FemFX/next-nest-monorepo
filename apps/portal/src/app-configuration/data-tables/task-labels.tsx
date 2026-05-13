'use client';

import { TaskLabel } from '@/components/task-label';
import { successToast } from '@/lib/toaster';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Pencil, TrashBin } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { useGetTaskLabels } from '@manage-easy/sdk/hooks/taskLabels';
import { TaskLabelEntity } from '@manage-easy/sdk/types';

const DeleteLabelDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-task-label').then(
		(e) => e.DeleteLabelDialog,
	),
);
const UpdateLabelModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-task-label').then(
		(e) => e.UpdateTaskLabelModal,
	),
);

export function TaskLabelsDataTable() {
	const { data, isLoading } = useGetTaskLabels();

	return (
		<DataTable
			gridId="task-labels"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Редактировать',
					// hidden: !ability.can('update', 'UnitMeasure'),
					iconStart: <Icon data={Pencil} size={15} />,
					action: () => NiceModal.show(UpdateLabelModal, { initial: row }),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					// hidden: !ability.can('delete', 'UnitMeasure'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () => NiceModal.show(DeleteLabelDialog, { labelId: row.id }),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'color',
					headerName: 'Цвет',
					cellRenderer: ({ data }: { data: TaskLabelEntity }) => (
						<Button
							onClick={async () => {
								await navigator.clipboard.writeText(data.color);
								successToast(
									'copy-color-success',
									`Цвет ${data.color} скопирован!`,
								);
							}}
						>
							<TaskLabel color={data.color} title={data.color} />
						</Button>
					),
				},
			]}
			onRowDoubleClicked={(event) => {
				return NiceModal.show(UpdateLabelModal, { initial: event.data });
			}}
		/>
	);
}

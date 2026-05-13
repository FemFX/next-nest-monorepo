'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Pencil, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { useGetServices } from '@manage-easy/sdk/hooks/services';
import { ServiceEntity } from '@manage-easy/sdk/types';
import { serviceTypeMapper } from '../mappers/service-type';

const DeleteServiceDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-service').then(
		(e) => e.DeleteServiceDialog,
	),
);
const UpdateServiceModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-service').then(
		(e) => e.UpdateServiceModal,
	),
);

export function ServicesDataTable() {
	const { data, isLoading } = useGetServices();

	return (
		<DataTable
			gridId="services"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Редактировать',
					// hidden: !ability.can('update', 'UnitMeasure'),
					iconStart: <Icon data={Pencil} size={15} />,
					action: () => NiceModal.show(UpdateServiceModal, { initial: row }),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					// hidden: !ability.can('delete', 'UnitMeasure'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteServiceDialog, { serviceId: row.id }),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'payload',
					headerName: 'Данные',
				},
				{
					field: 'type',
					headerName: 'Тип',
					cellRenderer: ({ data }: { data: ServiceEntity }) =>
						serviceTypeMapper[data.type],
				},
				{
					field: 'secret',
					headerName: 'Секрет',
				},
			]}
			onRowDoubleClicked={(event) => {
				return NiceModal.show(UpdateServiceModal, { initial: event.data });
			}}
		/>
	);
}

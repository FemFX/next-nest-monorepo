'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { useGetUnitMeasures } from '@manage-easy/sdk/hooks/unitMeasures';
import { useRouter } from 'next/navigation';

import {
	defaultArchivedColumn,
	defaultMetaColumns,
} from '@/app-configuration/data-tables/base/default-meta-columns';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';

const DeleteUnitMeasureDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-unit-measure').then(
		(e) => e.DeleteUnitMeasureDialog,
	),
);

export function UnitMeasuresDataTable() {
	const { data, isLoading } = useGetUnitMeasures();

	const router = useRouter();

	const ability = useAbility();

	return (
		<DataTable
			gridId="unit-measures"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.unitMeasure(row.id)),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					hidden: !ability.can('delete', 'UnitMeasure'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteUnitMeasureDialog, { unitMeasureId: row.id }),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
					// width: 150,
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'alias',
					headerName: 'Краткое',
					// width: 100
				},
				// {
				//   field: 'description',
				//   headerName: 'Описание',
				// },
				// {
				//   field: 'isActive',
				//   headerName: 'Активная?',
				//   width: 100,
				//   cellRenderer: BooleanColumn,
				// },
				defaultArchivedColumn,
				...defaultMetaColumns,
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.unitMeasure(event.data.id));
				}
			}}
		/>
	);
}

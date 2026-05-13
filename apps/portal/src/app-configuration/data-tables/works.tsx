'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { ActionTooltip, Icon } from '@gravity-ui/uikit';
import { DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import { useGetWorks } from '@manage-easy/sdk/hooks/works';
import type {
	GetWorksResponse,
	ResourceOnWorkEntity,
	WorkEntity,
} from '@manage-easy/sdk/types';
import { useRouter } from 'next/navigation';

import {
	defaultArchivedColumn,
	defaultMetaColumns,
} from '@/app-configuration/data-tables/base/default-meta-columns';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { Actions, Column } from '@manage-easy/data-table';
import { formatPrice } from '@manage-easy/utils';
import { useCallback, useMemo } from 'react';
import { UnitMeasureColumn } from '../data-table-columns/unit-measure';
import { UnitMeasureFilter } from '../filters/unit-measure';

const DeleteWorkDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-work').then(
		(e) => e.DeleteWorkDialog,
	),
);

type Item = GetWorksResponse[number];

export function WorksDataTable() {
	const { data, isLoading } = useGetWorks();

	const router = useRouter();
	const ability = useAbility();

	const columns = useMemo<Column<Item>[]>(
		() => [
			{
				field: 'title',
				headerName: 'Название',
				// width: 700,
				getQuickFilterText: ({ value }) => value,
			},
			{
				field: 'resources',
				headerName: 'Ресурсы',
				// width: 180,
				cellRenderer: ({ value }: { value: ResourceOnWorkEntity[] }) =>
					value.length > 0 ? (
						<ActionTooltip
							openDelay={0}
							title="Ресурсы:"
							description={
								<ul>
									{value.map((item) => (
										<li key={`${item.workId}-${item.resource.id}`}>
											- {item.resource.title}
										</li>
									))}
								</ul>
							}
						>
							<span>{value.length}</span>
						</ActionTooltip>
					) : (
						EmptyColumnSymbol
					),
			},
			{
				field: 'unitPrice',
				headerName: 'Цена, ед',
				// width: 140,
				cellRenderer: ({ data }: { data: WorkEntity }) =>
					formatPrice(data.unitPrice),
			},
			{
				field: 'unitMeasure',
				headerName: 'Ед. измерения',
				// width: 180,
				cellRenderer: UnitMeasureColumn,
				filterValueGetter: ({ data }) => data?.unitMeasure.title,
				filter: UnitMeasureFilter,
			},
			{
				field: 'duration',
				headerName: 'Длительность',
				// width: 180,
				cellRenderer: ({ data }: { data: WorkEntity }) =>
					`${data.duration} ${declineWord(data.duration, {
						base: 'д',
						one: 'ень',
						two: 'ня',
						five: 'ней',
					})}`,
			},
			defaultArchivedColumn,
			...defaultMetaColumns,
		],
		[],
	);

	const actions = useCallback<Actions<Item>>(
		(row) => [
			{
				text: 'Открыть',
				action: () => router.push(routes.work(row.id)),
				iconStart: <Icon data={Eye} size={15} />,
			},
			{
				action: () => NiceModal.show(DeleteWorkDialog, { workId: row.id }),
				iconStart: <Icon data={TrashBin} size={15} />,
				text: 'Удалить',
				theme: 'danger' as const,
				hidden: !ability.can('delete', 'Work'),
			},
		],
		[ability.can, router.push],
	);

	return (
		<DataTable<Item>
			gridId="works"
			getRowId={(params) => params.data.id.toString()}
			data={data ?? []}
			loading={isLoading}
			actions={actions}
			columns={columns}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.work(event.data.id));
				}
			}}
		/>
	);
}

'use client';

import { DiffCol } from '@/components/ui/diff-col';
import { DataTable } from '@manage-easy/data-table';
import { useGetProjectResources } from '@manage-easy/sdk/hooks/projectsResources';
import { ProjectResourceEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { parseAsStringEnum, useQueryState } from 'nuqs';
import { useMemo } from 'react';

// TODO
export function ProjectResourcesDataTable({
	projectId,
}: {
	projectId: number;
}) {
	const [view] = useQueryState(
		'view',
		parseAsStringEnum(['all', 'up', 'down']).withDefault('all'),
	);

	const { data, isLoading } = useGetProjectResources({
		projectId,
	});

	const filteredData = useMemo(
		() =>
			data?.filter((resource) => {
				if (view === 'down') {
					return (
						resource.actualVolume !== 0 &&
						resource.actualVolume < Number(resource.planVolume)
						// 	||
						// (resource.amount !== 0 &&
						// 	resource.amount < Number(resource.amount))
					);
				}

				if (view === 'up') {
					return (
						resource.actualVolume > resource.planVolume
						// || resource.actualAmount > resource.amount
					);
				}

				return true;
			}) ?? [],
		[data, view],
	);

	return (
		<DataTable
			gridId="project-resources"
			// className="h-[560px]!"
			data={filteredData}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			columns={[
				{
					field: 'title',
					headerName: 'Ресурсы',
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'planVolume',
					headerName: 'Объем (план)',
					cellRenderer: ({ data }: { data: ProjectResourceEntity }) =>
						data.planVolume,
					width: 170,
				},
				{
					field: 'actualVolume',
					headerName: 'Объем (факт)',
					cellRenderer: ({ data }: { data: ProjectResourceEntity }) =>
						data.actualVolume === 0 ? (
							'-'
						) : (
							<DiffCol base={data.planVolume} current={data.actualVolume}>
								{data.actualVolume}
							</DiffCol>
						),
					width: 170,
				},
				{
					field: 'orderedVolume',
					headerName: 'Объем (заказанный)',
					cellRenderer: ({ data }: { data: ProjectResourceEntity }) =>
						formatPrice(data.orderedVolume),
				},
				{
					field: 'planAmount',
					headerName: 'Стоимость (план)',
					cellRenderer: ({ data }: { data: ProjectResourceEntity }) =>
						formatPrice(data.planAmount),
				},
				{
					field: 'actualAmount',
					headerName: 'Стоимость (факт)',
					cellRenderer: ({ data }: { data: ProjectResourceEntity }) =>
						data.actualAmount === 0 ? (
							'-'
						) : (
							<DiffCol base={data.planAmount} current={data.actualAmount}>
								{formatPrice(data.actualAmount)}
							</DiffCol>
						),
				},
				// {
				// 	field: 'orderedAmount',
				// 	headerName: 'Сумма (заказанного ресурса)',
				// 	cellRenderer: ({ data }: { data: ProjectResourceEntity }) =>
				// 		formatPrice(data.orderedQuantity),
				// },
			]}
		/>
	);
}

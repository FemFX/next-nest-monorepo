'use client';

import { useMemo } from 'react';

import { DataTable } from '@manage-easy/data-table';
import { useGetProjectWorks } from '@manage-easy/sdk/hooks/projectsWorks';
import type { ProjectWorkEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { parseAsStringEnum, useQueryState } from 'nuqs';

import { DiffCol } from '@/components/ui/diff-col';

export function ProjectWorksDataTable({ projectId }: { projectId: number }) {
	const [view] = useQueryState(
		'view',
		parseAsStringEnum(['all', 'up', 'down']).withDefault('all'),
	);

	const { data, isLoading } = useGetProjectWorks({
		projectId,
	});

	const filteredData = useMemo(
		() =>
			data?.filter((resource) => {
				if (view === 'down') {
					return (
						// (resource.actualQuantity !== 0 &&
						//   resource.actualQuantity < Number(resource.quantity)) ||
						resource.actualAmount !== 0 &&
						resource.actualAmount < Number(resource.planAmount)
					);
				}

				if (view === 'up') {
					return (
						// resource.actualQuantity > resource.quantity ||
						resource.actualAmount > resource.planAmount
					);
				}

				return true;
			}) ?? [],
		[data, view],
	);

	return (
		<DataTable
			gridId="project-works"
			// className="h-[560px]!"
			data={filteredData}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			columns={[
				{
					field: 'title',
					headerName: 'Работы',
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'planVolume',
					headerName: 'Объем (план)',
					cellRenderer: ({ data }: { data: ProjectWorkEntity }) =>
						data.planVolume,
				},
				{
					field: 'actualVolume',
					headerName: 'Объем (факт)',
					cellRenderer: ({ data }: { data: ProjectWorkEntity }) =>
						data.actualVolume === 0 ? (
							'-'
						) : (
							<DiffCol base={data.planVolume} current={data.actualVolume}>
								{data.actualVolume}
							</DiffCol>
						),
				},
				{
					field: 'planAmount',
					headerName: 'Стоимость (план)',
					cellRenderer: ({ data }: { data: ProjectWorkEntity }) =>
						formatPrice(data.planAmount),
				},
				{
					field: 'actualAmount',
					headerName: 'Стоимость (факт)',
					cellRenderer: ({ data }: { data: ProjectWorkEntity }) =>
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
				// 	cellRenderer: ({ data }: { data: ProjectWorkEntity }) =>
				// 		formatPrice(data.orderedAmount),
				// },
			]}
		/>
	);
}

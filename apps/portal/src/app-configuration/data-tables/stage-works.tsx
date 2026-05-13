'use client';

import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { ActionTooltip, Icon } from '@gravity-ui/uikit';
import { DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import { useGetStageWorks } from '@manage-easy/sdk/hooks/stageWorks';
import type { GetStageWorksQueryResponse } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useRouter } from 'next/navigation';
import { UnitMeasureColumn } from '../data-table-columns/unit-measure';

const DeleteWorkOnStageModal = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-stage-work').then(
		(e) => e.DeleteWorkOnStageModal,
	),
);
const EditWorkOnStageModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-stage-work').then(
		(e) => e.EditWorkOnStageModal,
	),
);

type Item = GetStageWorksQueryResponse[number];

export function WorksOnStagesDataTable({ stageId }: { stageId: number }) {
	const { data, isLoading } = useGetStageWorks(stageId);
	const router = useRouter();

	return (
		<DataTable
			// className="h-[500px]!"
			gridId="work-on-stages"
			loading={isLoading}
			getRowId={(row) => `${row.data.stageId}-${row.data.workId}`}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.work(row.workId)),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteWorkOnStageModal, {
							stageId,
							workId: row.work.id,
						}),
				},
			]}
			data={data ?? []}
			columns={[
				{ field: 'work.title', headerName: 'Работа' },
				{
					field: 'work.unitPrice',
					headerName: 'Цена, ед',
					cellRenderer: ({ data }: { data: Item }) =>
						formatPrice(data.work.unitPrice),
				},
				{
					field: 'work.unitMeasure',
					headerName: 'Единица измерения',
					// width: 160,
					cellRenderer: UnitMeasureColumn,
					filterValueGetter: ({ data }) => data?.work.unitMeasure.title,
				},
				{
					field: 'work.resources',
					headerName: 'Ресурсы',
					// width: 180,
					cellRenderer: ({ data }: { data: Item }) =>
						data.work.resources.length > 0 ? (
							<ActionTooltip
								openDelay={0}
								title="Ресурсы:"
								description={
									<ul>
										{data.work.resources.map((item) => (
											<li key={`${item.workId}-${item.resource.id}`}>
												- {item.resource.title}
											</li>
										))}
									</ul>
								}
							>
								<span>{data.work.resources.length}</span>
							</ActionTooltip>
						) : (
							EmptyColumnSymbol
						),
				},
				{
					field: 'work.duration',
					headerName: 'Продолжительность',
					// width: 180,
					cellRenderer: ({ data }: { data: Item }) =>
						`${data.work.duration} ${declineWord(data.work.duration, {
							base: 'д',
							one: 'ень',
							two: 'ня',
							five: 'ней',
						})}`,
				},
				// {
				//   field: 'work.isActive',
				//   headerName: 'Активная?',
				//   width: 100,
				//   cellRenderer: ({ value }: { value: boolean }) =>
				//     value ? 'Да' : 'Нет',
				// },
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					return NiceModal.show(EditWorkOnStageModal, {
						workOnStage: event.data,
					});
				}
			}}
		/>
	);
}

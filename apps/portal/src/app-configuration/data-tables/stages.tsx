'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { ActionTooltip, Icon } from '@gravity-ui/uikit';
import { DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { useGetStages } from '@manage-easy/sdk/hooks/stages';
import { useRouter } from 'next/navigation';

import {
	defaultArchivedColumn,
	defaultMetaColumns,
} from '@/app-configuration/data-tables/base/default-meta-columns';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { WorkOnStageEntity } from '@manage-easy/sdk/types';

const DeleteStageDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-stage').then(
		(e) => e.DeleteStageDialog,
	),
);

export function StagesDataTable() {
	const { data, isLoading } = useGetStages();

	const router = useRouter();
	const ability = useAbility();

	return (
		<DataTable
			gridId="stages"
			// className="h-[600px]!"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Открыть',
					action: () => router.push(routes.stage(row.id)),
					iconStart: <Icon data={Eye} size={15} />,
				},
				{
					action: () => NiceModal.show(DeleteStageDialog, { stageId: row.id }),
					iconStart: <Icon data={TrashBin} size={15} />,
					text: 'Удалить',
					theme: 'danger' as const,
					hidden: !ability.can('delete', 'Stage'),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
					// width: 400,
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'description',
					headerName: 'Описание',
					// width: 400
				},
				{
					field: 'works',
					headerName: 'Работы',
					// width: 180,
					cellRenderer: ({ value }: { value: WorkOnStageEntity[] }) =>
						value.length > 0 ? (
							<ActionTooltip
								openDelay={0}
								title="Работы:"
								description={
									<ul>
										{value.map((item) => (
											<li key={`${item.stageId}-${item.work.id}`}>
												- {item.work.title}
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
				defaultArchivedColumn,
				...defaultMetaColumns,
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.stage(event.data.id));
				}
			}}
		/>
	);
}

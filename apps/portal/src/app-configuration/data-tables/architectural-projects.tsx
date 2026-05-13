'use client';

import { Archive, Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { DeadlineColumn } from '@manage-easy/data-table';
import { SelectFilter } from '@manage-easy/data-table';
import {
	useGetArchitecturalProjects,
	useUpdateArchitecturalProject,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';
import { useRouter } from 'next/navigation';

import { ArchitecturalProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/architectural-projects-collection-wrapper';
import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { priorityOptions } from '@/app-configuration/mappers/priority';
import { useAbility } from '@/lib/casl/components/ability.provider';

import { routes } from '@/lib/routes';
import NiceModal from '@ebay/nice-modal-react';
import { ArchitecturalProjectStatusColumn } from '../data-table-columns/architectural-project-status';
import { PriorityColumn } from '../data-table-columns/priority';
import { architecturalProjectStatusOptions } from '../mappers/architectural-project-status';
import { DeleteArchitecturalProjectDialog } from '../modals/delete-architectural-project';

export function ArchitecturalProjectsTable() {
	const { data, isLoading } = useGetArchitecturalProjects();

	const ability = useAbility();
	const { mutateAsync: updateProject } = useUpdateArchitecturalProject();

	const router = useRouter();

	return (
		<ArchitecturalProjectsCollectionWrapper
			isEmpty={!isLoading && data?.length === 0}
		>
			<DataTable
				gridId="architectural-projects"
				data={data ?? []}
				loading={isLoading}
				actions={(row) => [
					{
						text: 'Открыть',
						action: () => router.push(routes.architecturalProject(row.id)),
						iconStart: <Icon data={Eye} size={15} />,
					},
					{
						action: () =>
							updateProject({ id: row.id, data: { isArchived: true } }),
						iconStart: <Icon data={Archive} size={15} />,
						text: 'Архивировать',
						hidden: !ability.can(
							'update',
							'ArchitecturalProject',
							'isArchived',
						),
					},
					{
						action: () =>
							// @ts-ignore
							NiceModal.show(DeleteArchitecturalProjectDialog, {
								architecturalProjectId: row.id,
							}),
						iconStart: <Icon data={TrashBin} size={15} />,
						text: 'Удалить',
						theme: 'danger' as const,
						// hidden: ability.can('delete', 'ArchitecturalProject'),
					},
				]}
				columns={[
					{
						field: 'status',
						headerName: 'Статус',
						// width: 120,
						cellRenderer: ArchitecturalProjectStatusColumn,
						filter: SelectFilter(
							'status',
							'Статус',
							architecturalProjectStatusOptions,
						),
					},
					{
						field: 'title',
						headerName: 'Название',
						// width: 170,
						getQuickFilterText: ({ value }) => value,
					},
					// { field: 'projectTitle', headerName: 'Название проекта', width: 200 },
					// {
					// 	field: 'material',
					// 	headerName: 'Материал',
					// 	width: 150,
					// 	cellRenderer: MaterialColumn,
					// 	filter: SelectFilter('material', 'Материал', materialOptions),
					// },
					{
						field: 'priority',
						headerName: 'Приоритет',
						// width: 150,
						cellRenderer: PriorityColumn,
						filter: SelectFilter('priority', 'Приоритет', priorityOptions),
					},
					// {
					// 	field: 'storey',
					// 	headerName: 'Этажность',
					// 	width: 150,
					// 	cellRenderer: StoreyColumn,
					// 	filter: SelectFilter('storey', 'Этажность', storeyOptions),
					// },
					// {
					// 	colId: 'projectRoof',
					// 	headerName: 'Крыша',
					// 	width: 150,
					// 	cellRenderer: ({ data }: { data: ArchitecturalProjectEntity }) =>
					// 		data.roofType
					// 			? `${data.roofType}${data.roofColor ? `(${data.roofColor})` : ''}`
					// 			: EmptyColumnSymbol,
					// },
					// {
					// 	field: 'houseArea',
					// 	headerName: 'S пом.',
					// 	width: 120,
					// 	cellRenderer: AreaColumn,
					// },
					// {
					// 	field: 'commonArea',
					// 	headerName: 'S общая',
					// 	width: 120,
					// 	cellRenderer: AreaColumn,
					// },
					// { field: 'projectTitle', headerName: 'Проект' },
					{
						field: 'deadline',
						headerName: 'Дедлайн',
						cellRenderer: ({ data }: { data: ArchitecturalProjectEntity }) => (
							<DeadlineColumn
								deadline={data.deadline}
								limit={60}
								isCompleted={
									data.status === 'Done' || data.status === 'Completed'
								}
							/>
						),
						filter: 'agDateColumnFilter',
					},
					...defaultMetaColumns,
				]}
				onRowDoubleClicked={(event) => {
					if (event.data) {
						router.push(routes.architecturalProject(event.data.id));
					}
				}}
			/>
		</ArchitecturalProjectsCollectionWrapper>
	);
}

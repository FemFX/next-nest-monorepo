'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Archive, Eye, TrashBin } from '@gravity-ui/icons';
import { ClipboardButton, Icon, Link } from '@gravity-ui/uikit';
import { DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { DeadlineColumn } from '@manage-easy/data-table';
import { SelectFilter } from '@manage-easy/data-table';
import {
	useGetProjects,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';
import { useRouter } from 'next/navigation';

import { ProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-collection-wrapper';
import { CadastralNumberColumn } from '@/app-configuration/data-table-columns/cadastral-number';
import { PriorityColumn } from '@/app-configuration/data-table-columns/priority';
import { ProjectStatusColumn } from '@/app-configuration/data-table-columns/project-status';
import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { priorityOptions } from '@/app-configuration/mappers/priority';
import { projectStatusOptions } from '@/app-configuration/mappers/project-status';
import { useAbility } from '@/lib/casl/components/ability.provider';

import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { ProjectEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

const DeleteProjectDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-project').then(
		(e) => e.DeleteProjectDialog,
	),
);

export function ProjectsDataTable() {
	const { data: items, isLoading } = useGetProjects(
		{},
		{
			query: {
				select: (data) =>
					data.map((project) => ({
						id: project.id,
						createdAt: project.createdAt,
						updatedAt: project.updatedAt,
						deadline: project.deadline,
						contractAmount: project.contractAmount,
						contractNumber: project.contractNumber,
						cadastralNumber: project.cadastralNumber,
						distanceFromMKAD: project.distanceFromMKAD,
						contractSignedDate: project.contractSignedDate,
						yMapsUrl: project.yMapsUrl,
						address: project.address,
						priority: project.priority,
						title: project.title,
						status: project.status,
					})),
			},
		},
	);

	const router = useRouter();

	const ability = useAbility();

	const { mutateAsync: updateProject } = useUpdateProject();

	return (
		<ProjectsCollectionWrapper
			isEmpty={!isLoading && items?.length === 0}
			className="rounded-[8px] bg-white"
		>
			<DataTable
				gridId="projects"
				data={items ?? []}
				loading={isLoading}
				getRowId={(row) => row.data.id.toString()}
				actions={(row) => [
					{
						text: 'Открыть',
						iconStart: <Icon data={Eye} size={15} />,
						action: () => router.push(routes.constructionProject(row.id)),
					},
					{
						action: () =>
							updateProject({ id: row.id, data: { isArchived: true } }),
						iconStart: <Icon data={Archive} size={15} />,
						text: 'Архивировать',
						hidden: !ability.can('update', 'Project', 'isArchived'),
					},
					{
						action: () =>
							NiceModal.show(DeleteProjectDialog, { projectId: row.id }),
						iconStart: <Icon data={TrashBin} size={15} />,
						text: 'Удалить',
						theme: 'danger' as const,
						hidden: !ability.can('delete', 'Project'),
					},
				]}
				columns={[
					{
						field: 'status',
						headerName: 'Статус',
						// width: 120,
						cellRenderer: ProjectStatusColumn,
						filter: SelectFilter('status', 'Статус', projectStatusOptions),
					},
					{
						field: 'title',
						headerName: 'Название',
						// width: 170,
						getQuickFilterText: ({ value }) => value,
					},
					// {
					//   colId: 'project',
					//   headerName: 'Проект',
					//   cellRenderer: ({
					//     data,
					//   }: {
					//     data: ProjectEntity
					//   }) => [data.projectTitle, data.projectConfiguration].join(' '),
					//   width: 200,
					// },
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
					{
						field: 'address',
						headerName: 'Адрес',
						// width: 500,
						cellRenderer: ({
							data,
						}: { data: Exclude<typeof items, undefined>[number] }) =>
							data.address ? (
								<>
									<div className="mr-1.5">
										<ClipboardButton size="s" text={data.address} />
									</div>
									{data.yMapsUrl ? (
										<Link href={data.yMapsUrl} target="_blank">
											{data.address}, ({data.distanceFromMKAD} км до МКАД)
										</Link>
									) : (
										<>
											{data.address}, ({data.distanceFromMKAD} км до МКАД)
										</>
									)}
								</>
							) : (
								EmptyColumnSymbol
							),
					},
					{
						field: 'cadastralNumber',
						headerName: 'Кадастровый номер',
						cellRenderer: CadastralNumberColumn,
					},
					// {
					//   field: 'organization',
					//   headerName: 'Компания',
					//   cellRenderer: ({
					//     value,
					//   }: {
					//     value: ProjectEntity['organization']
					//   }) => (value ? organizationMapper[value].title : undefined),
					// },
					// { field: 'size', headerName: 'Габариты', width: 140 },
					// {
					// 	field: 'storey',
					// 	headerName: 'Этажность',
					// 	width: 150,
					// 	cellRenderer: StoreyColumn,
					// 	filter: SelectFilter('storey', 'Этажность', storeyOptions),
					// },
					// { field: 'roof', headerName: 'Крыша', width: 150 },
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
					{
						colId: 'contract',
						headerName: 'Договор',
						cellRenderer: ({
							data,
						}: {
							data: Exclude<typeof items, undefined>[number];
						}) =>
							[
								data.contractNumber ? `№ ${data.contractNumber}` : '',
								data.contractSignedDate
									? `от ${formatDateDefault(data.contractSignedDate)}`
									: '',
							].join(' '),
						// width: 250,
					},
					{
						colId: 'contractAmount',
						headerName: 'Сумма по договору',
						cellRenderer: ({ data }: { data: ProjectEntity }) =>
							formatPrice(data.contractAmount),
					},
					// {
					//   field: 'mortgage',
					//   headerName: 'Ипотека',
					//   cellRenderer: MortgageColumn,
					// },
					// { field: 'projectTitle', headerName: 'Проект' },
					// {
					//   field: "alerts",
					//   headerName: "Требуется действие",
					//   autoHeight: true,
					//   cellRenderer: ProjectAlertsColumn(setProjectAlertsDrawer),
					// },
					// {
					//   field: "stage",
					//   headerName: "Стадия",
					//   cellRenderer: ProjectStageColumn,
					// },
					// {
					//   field: "client",
					//   headerName: "Клиент",
					//   cellRenderer: PersonColumn,
					// },
					// {
					//   field: "users",
					//   headerName: "Менеджер",
					//   cellRenderer: PersonRoleColumn("Менеджер"),
					// },
					// {
					//   field: "users",
					//   headerName: "Прораб",
					//   cellRenderer: PersonRoleColumn("Прораб"),
					// },
					{
						field: 'deadline',
						headerName: 'Дедлайн',
						cellRenderer: ({
							data,
						}: { data: Exclude<typeof items, undefined>[number] }) => (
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
						router.push(routes.constructionProject(event.data.id));
					}
				}}
			/>
			{/*<Drawer*/}
			{/*  onEscape={() => setProjectAlertsDrawer(undefined)}*/}
			{/*  onVeilClick={() => setProjectAlertsDrawer(undefined)}*/}
			{/*>*/}
			{/*  <DrawerItem*/}
			{/*    direction="right"*/}
			{/*    gridId="project-alerts-drawer"*/}
			{/*    visible={typeof projectAlertsDrawer !== 'undefined'}*/}
			{/*    content={*/}
			{/*      <div className="relative w-[300px]">*/}
			{/*        <DrawerCloseButton*/}
			{/*          onClick={() => setProjectAlertsDrawer(undefined)}*/}
			{/*        />*/}
			{/*        <div className="h-[54px] border-b border-black/10 p-[16px]">*/}
			{/*          <Text variant="subheader-2">Проблемы на объекте</Text>*/}
			{/*        </div>*/}
			{/*        <Virtuoso*/}
			{/*          className="h-[calc(100vh-54px)]!"*/}
			{/*          data={projectAlertsDrawer ?? []}*/}
			{/*          itemContent={(_, item) => (*/}
			{/*            <div*/}
			{/*              key={item.id}*/}
			{/*              className="flex flex-col gap-[4px] border-b border-black/10 px-[16px] py-[12px]"*/}
			{/*            >*/}
			{/*              <Text className="font-bold!" variant="body-short">*/}
			{/*                {item.title}*/}
			{/*              </Text>*/}
			{/*              {item.description ? (*/}
			{/*                <Text variant="body-1">{item.description}</Text>*/}
			{/*              ) : null}*/}
			{/*            </div>*/}
			{/*          )}*/}
			{/*        />*/}
			{/*      </div>*/}
			{/*    }*/}
			{/*  />*/}
			{/*</Drawer>*/}
		</ProjectsCollectionWrapper>
	);
}

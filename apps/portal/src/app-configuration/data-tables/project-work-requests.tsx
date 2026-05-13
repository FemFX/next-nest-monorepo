'use client';

import {
	ActionsPanel,
	Checkbox,
	Icon,
	Label,
	Text,
	Tooltip,
	useMobile,
} from '@gravity-ui/uikit';
import { ProjectWorkEntity } from '@manage-easy/sdk/types';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { filterItems, fuseOptions } from '@/utils/fuse';
import NiceModal from '@ebay/nice-modal-react';
import { ChevronDown, ChevronRight } from '@gravity-ui/icons';
import { Table, useTable } from '@gravity-ui/table';
import { ExpandedState, Row } from '@gravity-ui/table/tanstack';
import { Show } from '@manage-easy/gravity-ui-extended';
import { useGetProjectWorks } from '@manage-easy/sdk/hooks/projectsWorks';
import { ScrollArea, ScrollBar } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useQueryState } from 'nuqs';
import { useMemo, useState } from 'react';

const WorkActModal = dynamicComponent(() =>
	import('@/app-configuration/modals/work-act-details').then(
		(e) => e.WorkActModal,
	),
);
const CreateProjectWorkActModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-work-act').then(
		(e) => e.CreateProjectWorkActModal,
	),
);
// const JoinWorkRequestsDialog = dynamicComponent(() =>
// 	import('@/app-configuration/modals/join-work-requests').then(
// 		(e) => e.JoinWorkRequestsDialog,
// 	),
// );

interface WorkRequestWithSubRowsEntity extends ProjectWorkEntity {
	subRows: WorkRequestWithSubRowsEntity[];
	itemType: 'stage' | 'work';
}

function groupWorkRequests(workRequests: ProjectWorkEntity[]) {
	const grouped = new Map<number, WorkRequestWithSubRowsEntity>();

	for (const request of workRequests) {
		const { stageId, stageTitle, planVolume } = request;

		if (!grouped.has(stageId)) {
			grouped.set(stageId, {
				...request,
				title: stageTitle,
				planVolume: 0,
				subRows: [],
				itemType: 'stage',
			});
		}

		// biome-ignore lint/style/noNonNullAssertion: <explanation>
		const parent = grouped.get(stageId)!;

		parent.subRows.push({
			...request,
			itemType: 'work',
		} as WorkRequestWithSubRowsEntity);
		parent.planVolume += planVolume;
	}

	return Array.from(grouped.values())
		.map((stage, stageIndex) => {
			const startedAt =
				stage.subRows.length > 0
					? new Date(
							Math.min(
								...stage.subRows
									.map((e) =>
										e.startedAt
											? new Date(e.startedAt).getTime()
											: Number.MAX_SAFE_INTEGER,
									)
									.filter((e) => e !== Number.MAX_SAFE_INTEGER),
							) || Date.now(),
						)
					: new Date();

			const completedAt =
				stage.subRows.length > 0
					? new Date(
							Math.min(
								...stage.subRows
									.map((e) =>
										e.completedAt
											? new Date(e.completedAt).getTime()
											: Number.MAX_SAFE_INTEGER,
									)
									.filter((e) => e !== Number.MAX_SAFE_INTEGER),
							) || Date.now(),
						)
					: new Date();

			stage.title = `${stageIndex + 1}. ${stage.title}`;
			stage.startedAt = startedAt;
			stage.completedAt = completedAt;

			stage.subRows = stage.subRows.map((subRow, subIndex) => ({
				...subRow,
				title: `${stageIndex + 1}.${subIndex + 1} ${subRow.title}`,
			}));

			return stage;
		})
		.sort((a, b) => {
			const timeA =
				a.startedAt instanceof Date
					? a.startedAt.getTime()
					: Number.MAX_SAFE_INTEGER;
			const timeB =
				b.startedAt instanceof Date
					? b.startedAt.getTime()
					: Number.MAX_SAFE_INTEGER;
			return timeA - timeB;
		});
}

export function ProjectWorkRequestsDataTable({
	projectId,
}: {
	projectId: number;
}) {
	const [query] = useQueryState('query', {
		clearOnDefault: true,
		defaultValue: '',
	});
	const [expanded, setExpanded] = useState<ExpandedState>({});
	const [selected, setSelected] = useState<Record<string, boolean>>({});
	const isMobile = useMobile();

	const { data, isLoading } = useGetProjectWorks(
		{
			projectId,
		},
		{
			query: {
				select: (data) =>
					data.map((item) => ({
						...item,
						actualAmount: item.actualVolume * item.actualUnitPrice,
						planAmount: item.planVolume * item.planUnitPrice,
					})),
			},
		},
	);
	const items = useMemo(() => groupWorkRequests(data ?? []), [data]);
	const selectedWorkIds = Object.keys(selected).filter((key) => selected[key]);
	const selectedRows =
		items
			.flatMap((item) =>
				item.itemType === 'stage'
					? item.subRows.filter((resource) =>
							selectedWorkIds.includes(resource.id.toString()),
						)
					: selectedWorkIds.includes(item.id.toString())
						? [item]
						: [],
			)
			.filter(Boolean) ?? [];
	const ids = selectedRows.map((row) => row.id);
	const uniqueIds = new Set(selectedRows.map((s) => s.workId));
	const hasActId = selectedRows.some(
		(row) => row.workActIds && row.workActIds.length > 0,
	);
	const filteredItems = useMemo(() => {
		if (!query) return items;

		return items.reduce(
			(acc, stageOrWork) => {
				if (stageOrWork.itemType === 'stage') {
					const filteredSubRows = filterItems(
						stageOrWork.subRows ?? [],
						query,
						fuseOptions,
					);
					if (filteredSubRows.length > 0) {
						acc.push({ ...stageOrWork, subRows: filteredSubRows });
					}
				} else if (filterItems([stageOrWork], query, fuseOptions).length) {
					acc.push(stageOrWork);
				}
				return acc;
			},
			[] as typeof items,
		);
	}, [items, query]);
	const table = useTable({
		columns: [
			{
				id: 'select',
				// header: () => (
				// 	<input
				// 		type="checkbox"
				// 		checked={Object.values(selected).every(Boolean)}
				// 		onChange={(e) => {
				// 			const isChecked = e.target.checked;
				// 			setSelected(
				// 				Object.fromEntries(
				// 					(data ?? []).map((item) => [item.id, isChecked]),
				// 				),
				// 			);
				// 		}}
				// 	/>
				// ),
				cell: ({ row }) => (
					<Checkbox
						className="ml-2"
						checked={
							row.original.itemType === 'work'
								? selected[row.original.id]
								: row.original.subRows.length > 0 &&
									row.original.subRows.every((s) => selected[s.id])
						}
						onChange={(e) => {
							const isChecked = e.target.checked;
							setSelected((prev) => {
								const newSelectedRows = { ...prev };
								newSelectedRows[row.original.id] = isChecked;

								if (row.original.itemType === 'stage') {
									for (const resource of row.original.subRows ?? []) {
										newSelectedRows[resource.id] = isChecked;
									}
								}

								return newSelectedRows;
							});
						}}
					/>
				),
				size: 35,
			},
			{
				id: 'expander',
				header: '',
				size: 35,
				cell: ({ row }) =>
					row.getCanExpand() ? (
						<button
							type="button"
							onClick={row.getToggleExpandedHandler()}
							className="ml-2 cursor-pointer"
						>
							{row.getIsExpanded() ? (
								<Icon data={ChevronDown} />
							) : (
								<Icon data={ChevronRight} />
							)}
						</button>
					) : null,
			},
			{
				header: 'Название',
				id: 'title',
				size: 300,
				cell: ({ row }) =>
					row.original.itemType === 'stage' ? (
						<Text>{row.original.title}</Text>
					) : (
						<div className="flex items-center gap-3">
							<Link href={routes.work(row.original.workId)}>
								{row.original.title}&nbsp;
							</Link>
							<Show
								when={
									row.original.workActIds && row.original.workActIds.length > 0
								}
							>
								{row.original.workActIds.map((workActId) => (
									<WorkActLabel key={workActId} actId={workActId} />
								))}
							</Show>
						</div>
					),
			},
			{
				header: 'Период',
				id: 'period',
				size: 180,
				cell: ({ row }) =>
					`${formatDateDefault(row.original.startedAt)} - ${formatDateDefault(row.original.completedAt)}`,
			},
			{
				id: 'unitPrice',
				header: 'Цена, ед.',
				cell: ({ row }) =>
					row.original.itemType === 'work'
						? `${formatPrice(row.original.actualUnitPrice)} / ${row.original.unitMeasure?.alias}`
						: '-',
			},
			{
				id: 'quantity',
				header: 'Объем',
				cell: ({ row }) => {
					return (
						<div className="flex items-center gap-2">
							{row.original.actualVolume.toFixed(2)}
							{/* {
								<SplitWorkRequestButton
									id={row.original.id}
									maxQuantity={row.original.quantity}
								/>
							} */}
						</div>
					);
				},
			},
			{
				id: 'amount',
				header: 'Сумма',
				cell: ({ row }) =>
					row.original.itemType === 'work'
						? formatPrice(
								row.original.actualVolume * row.original.actualUnitPrice,
							)
						: '-',
			},
			// {
			// 	id: 'counterparty',
			// 	size: 180,
			// 	header: 'Субподрядчик',
			// 	cell: ({ row }) =>
			// 		row.original.subcontractors ? (
			// 			<Link href={routes.counterparty(row.original.subcontractor.id)}>
			// 				{row.original.subcontractor.title}
			// 			</Link>
			// 		) : (
			// 			'-'
			// 		),
			// },
			// {
			// 	id: 'owner',
			// 	header: 'Создатель',
			// 	cell: ({ row }) =>
			// 		row.original.owner ? <UserLink user={row.original.owner} /> : '-',
			// },
		],
		data: filteredItems,
		enableExpanding: true,
		getSubRows: (item) => ('subRows' in item ? item.subRows : undefined),
		onExpandedChange: setExpanded,
		state: {
			expanded,
		},
	});
	const getGroupTitle = (row: Row<WorkRequestWithSubRowsEntity>) =>
		row.getValue<string>('title');

	function handleJoin() {
		// return NiceModal.show(JoinWorkRequestsDialog, {
		// 	ids,
		// 	onSuccess: () => setSelected({}),
		// });
	}

	function handleCreateAct() {
		return NiceModal.show(CreateProjectWorkActModal, {
			projectId,
			initialWorks: selectedRows,
			works: data ?? [],
		});
	}
	return (
		// <ProjectReportCollectionWrapper
		// 	borderNone
		// 	illustrationHeight={isMobile ? 150 : 200}
		// 	illustrationWidth={isMobile ? 200 : undefined}
		// 	isEmpty={!isLoading && data?.length === 0}
		// >
		<>
			<ScrollArea className="h-[650px]! relative overflow-x-auto rounded bg-white">
				<Table
					stickyHeader
					// rowClassName="h-[40px]"
					// cellClassName="h-[40px]"
					// headerClassName="pt-4! h-[40px]"
					// headerCellClassName="mt-2! pt-2! h-[40px]"
					table={table}
					className="h-[650px]! min-w-full bg-white"
					getGroupTitle={getGroupTitle}
					headerCellClassName="p-[12px]! content-center! align-middle!"
					cellClassName="p-[12px]! content-center! align-middle!"
				/>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>
			{selectedRows.length > 0 && (
				<ActionsPanel
					actions={[
						// ...(uniqueIds.size > 1 || ids.length === 1 || hasActId
						// 	? []
						// 	: [
						// 			{
						// 				id: 'join',
						// 				dropdown: {
						// 					item: {
						// 						text: 'Объединить',
						// 						action: () => handleJoin(),
						// 					},
						// 				},
						// 				button: {
						// 					props: {
						// 						children: 'Объединить',
						// 						onClick: () => handleJoin(),
						// 					},
						// 				},
						// 			},
						// 		]),
						// ...(selectedRows.some((row) => !!row.workActId)
						// 	? []
						// : [

						{
							id: 'create-work-act',
							dropdown: {
								item: {
									text: 'Создать акт',
									action: () => handleCreateAct(),
								},
							},
							button: {
								props: {
									children: 'Создать акт',
									onClick: () => handleCreateAct(),
								},
							},
						},
					]}
				/>
			)}
		</>
	);
}

function WorkActLabel({ actId }: { actId: number }) {
	return (
		<Tooltip content="Нажмите для просмотра информации" openDelay={0}>
			<button
				type="button"
				onClick={() =>
					NiceModal.show(WorkActModal, {
						actId,
					})
				}
			>
				<Label
					className="cursor-pointer! rounded-[16px]!"
					size="xs"
					theme="info"
				>
					Назначена
				</Label>
			</button>
		</Tooltip>
	);
}

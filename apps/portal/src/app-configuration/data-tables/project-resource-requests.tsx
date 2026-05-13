'use client';

import { useEffect, useMemo, useState } from 'react';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { filterItems, fuseOptions } from '@/utils/fuse';
import NiceModal from '@ebay/nice-modal-react';
import { ChevronDown, ChevronRight } from '@gravity-ui/icons';
import { Table, useTable } from '@gravity-ui/table';
import { ExpandedState, Row } from '@gravity-ui/table/tanstack';
import {
	ActionsPanel,
	Checkbox,
	Icon,
	Label,
	LabelProps,
	Text,
	Tooltip,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useGetProjectResources } from '@manage-easy/sdk/hooks/projectsResources';
import type { ProjectResourceEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useQueryState } from 'nuqs';
import { ResourceTypeLabel } from '../labels/resource-type';

// const JoinResourceRequestsDialog = dynamicComponent(() =>
// 	import('@/app-configuration/modals/join-resource-requests').then(
// 		(e) => e.JoinResourceRequestsDialog,
// 	),
// );
const CreateSupplyOrderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-supply-order').then(
		(e) => e.CreateSupplyOrderModal,
	),
);
const DeleteResourceRequestsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-resource-request').then(
		(e) => e.DeleteResourceRequestsModal,
	),
);
// const RequestModal = dynamicComponent(() =>
// 	import('@/app-configuration/modals/resource-request-details').then(
// 		(e) => e.RequestModal,
// 	),
// );
// const OrderModal = dynamicComponent(() =>
// 	import('@/app-configuration/modals/resource-order-details').then(
// 		(e) => e.OrderModal,
// 	),
// );
const ResourceRequestBatchesModal = dynamicComponent(() =>
	import('@/app-configuration/modals/resource-request-batches').then(
		(e) => e.ResourceRequestBatchesModal,
	),
);

interface Item extends ProjectResourceEntity {
	itemType: 'work' | 'resource';
	subRows: Item[];
}

export function ResourceRequestsDataTable({
	projectId,
	isCommon = false,
}: {
	projectId?: number;
	isCommon?: boolean;
}) {
	const [query] = useQueryState('query', {
		clearOnDefault: true,
		defaultValue: '',
	});
	const { data, isLoading } = useGetProjectResources(
		{ projectId },
		{
			query: {
				select: (data) => {
					return Object.values(
						(data ?? []).reduce(
							(acc, item) => {
								const groupKey = item.workId;
								if (!acc[groupKey]) {
									acc[groupKey] = {
										id: `work-${groupKey}`,
										title: item.workTitle,
										itemType: 'work',
										neededAt: item.neededAt,
										subRows: [],
									} as unknown as Item;
								}
								if (item.actualVolume - item.orderedVolume > 0) {
									acc[groupKey].subRows.push({
										...item,
										itemType: 'resource',
									} as Item);
								}

								return acc;
							},
							{} as Record<number, Item>,
						),
					)
						.map((group) => ({
							...group,
							subRows: group.subRows.sort(
								(a, b) =>
									new Date(a.neededAt).getTime() -
									new Date(b.neededAt).getTime(),
							),
						}))
						.sort(
							(a, b) =>
								new Date(a.neededAt).getTime() - new Date(b.neededAt).getTime(),
						);
				},
			},
		},
	);

	const getGroupTitle = (row: Row<Item>) => row.getValue<string>('title');

	const [mounted, setMounted] = useState(false);
	const [expanded, setExpanded] = useState<ExpandedState>({});
	const [selected, setSelected] = useState<Record<string, boolean>>({});

	useEffect(() => {
		if (!mounted && data && data.length > 0) {
			setMounted(true);
			setExpanded(
				(data ?? []).reduce(
					(acc, item) => {
						acc[item.id] = true;
						if (item.subRows) {
							for (const subRow of item.subRows) {
								acc[subRow.id] = true;
							}
						}
						return acc;
					},
					{ 0: true } as Record<string, boolean>,
				),
			);
		}
	}, [data, mounted]);
	// const resources = data?.filter(r => r.projectId === projectId)
	const resources = data?.flatMap((item) => item.subRows);
	const selectedResourceIds = Object.keys(selected).filter(
		(key) => selected[key],
	);

	const selectedRows =
		data
			?.flatMap((item) =>
				item.itemType === 'work'
					? item.subRows.filter((resource) =>
							selectedResourceIds.includes(resource.id.toString()),
						)
					: selectedResourceIds.includes(item.id.toString())
						? [item]
						: [],
			)
			.filter(Boolean) ?? [];
	const ids = selectedRows.map((row) => row.id);
	// const uniqueIds = new Set(selectedRows.map((s) => s.resourceId));
	const hasOrderId = selectedRows.some(
		(row) => row.orderIds && row.orderIds.length > 0,
	);

	const selectedProjectId = selectedRows.every(
		(row) => row.projectId === selectedRows[0]?.projectId,
	)
		? selectedRows[0]?.projectId
		: undefined;
	const filteredItems = useMemo(() => {
		if (!query) return data ?? [];

		return (data ?? []).reduce(
			(acc, item) => {
				if (item.itemType === 'work') {
					const filteredSubRows = filterItems(
						item.subRows ?? [],
						query,
						fuseOptions,
					);
					acc?.push({ ...item, subRows: filteredSubRows });
				} else {
					const filteredItem = filterItems([item], query, fuseOptions)[0];
					if (filteredItem) acc?.push(filteredItem);
				}
				return acc;
			},
			[] as typeof data,
		);
	}, [data, query]);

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
							row.original.itemType === 'resource'
								? selected[row.original.id]
								: row.original.subRows.length > 0 &&
									row.original.subRows.every((s) => selected[s.id])
						}
						onChange={(e) => {
							const isChecked = e.target.checked;
							setSelected((prev) => {
								const newSelectedRows = { ...prev };
								newSelectedRows[row.original.id] = isChecked;

								if (row.original.itemType === 'work') {
									for (const resource of row.original.subRows ?? []) {
										newSelectedRows[resource.id] = isChecked;
									}
								}

								return newSelectedRows;
							});
						}}
					/>
				),
				size: 50,
			},
			{
				id: 'expander',
				header: '',
				size: 50,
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
			...(projectId
				? []
				: [
						{
							id: 'project',
							header: 'Проект',
							cell: ({ row }: { row: Row<Item> }) => (
								<Link
									href={routes.constructionProject(
										row.original.projectId as number,
									)}
								>
									{row.original.projectTitle}
								</Link>
							),
						},
					]),
			{
				header: 'Название',
				id: 'title',
				cell: ({ row }) =>
					row.original.itemType === 'work' ? (
						<Text>{row.original.title}</Text>
					) : (
						<div className="flex items-center gap-3">
							<ResourceTypeLabel size="xs" value={row.original.type} />
							<Link href={routes.resource(row.original.resourceId)}>
								{row.original.title}&nbsp;
							</Link>
							{row.original?.orderIds &&
								row.original?.orderIds.length > 0 &&
								row.original.orderIds.map((orderId) => (
									<OrderLabel
										key={orderId}
										orderId={orderId}
										orderTitle={row.original.title}
										projectId={projectId}
									/>
								))}
							{/*{row.original?.batchNumber && (*/}
							{/*	<BatchLabel*/}
							{/*		resources={(resources ?? []).filter(*/}
							{/*			(item) => item.resourceId === row.original.resourceId,*/}
							{/*		)}*/}
							{/*		batchNumber={row.original.batchNumber}*/}
							{/*	/>*/}
							{/*)}*/}
						</div>
					),
				size: 580,
			},
			{
				header: 'Потребуется к',
				id: 'neededAt',
				cell: ({ row }) =>
					row.original.neededAt
						? formatDateDefault(row.original.neededAt)
						: undefined,
			},
			{
				header: () => <div className="text-center font-semibold">Объем</div>, // Доставлено/Заказано/Всего
				columns: [
					{
						id: 'actualVolume',
						header: 'Всего',
						cell: ({ row }) => (row.original.actualVolume ?? 0).toFixed(2),
					},
					{
						id: 'orderedVolume',
						header: 'В доставке',
						cell: ({ row }) => (row.original.orderedVolume ?? 0).toFixed(2),
					},
					{
						id: 'delivered',
						header: 'Доставлено',
						cell: ({ row }) => (row.original.deliveredVolume ?? 0).toFixed(2),
					},
				],
				id: 'quantity',

				size: 220,
			},
			{
				header: 'Цена, ед.',
				id: 'unitPrice',
				cell: ({ row }) =>
					row.original.itemType === 'work'
						? undefined
						: `${formatPrice(row.original.actualUnitPrice)} / ${row.original.unitMeasure?.alias}`,
			},
			{
				id: 'amount',
				header: 'Сумма',
				cell: ({ row }) =>
					row.original.itemType === 'work'
						? undefined
						: formatPrice(
								row.original.actualVolume * row.original.actualUnitPrice,
							),
			},
			// {
			// 	id: 'isPlanned',
			// 	header: 'По плану',
			// 	cell: ({ row }) =>
			// 		row.original.itemType === 'work' ? undefined : (
			// 			<ResourcePlannedLabel value={row.original.isPlanned} />
			// 		),
			// },
		],
		data: filteredItems ?? [],
		enableExpanding: true,
		getSubRows: (item) => ('subRows' in item ? item.subRows : undefined),
		onExpandedChange: setExpanded,
		state: {
			expanded,
		},
	});
	if (!data) return null;
	return (
		<>
			<ScrollArea className="h-[650px]! relative rounded bg-white">
				<Table
					stickyHeader
					// rowClassName="h-[40px]"
					// cellClassName="h-[40px]"
					// headerClassName="pt-4! h-[40px]"
					// headerCellClassName="mt-2! pt-2! h-[40px]"
					table={table}
					className="size-full border-t-1! border-slate-200! bg-white"
					getGroupTitle={getGroupTitle}
					headerCellClassName="p-[12px]! align-middle! content-center!"
					headerClassName="align-middle! content-center! h-[40px]! border-t-1! border-slate-200!"
					cellClassName="p-[12px]!"
				/>
			</ScrollArea>
			{selectedResourceIds.length > 0 && (
				<ActionsPanel
					actions={[
						// ...(uniqueIds.size > 1 || ids.length === 1 || hasOrderId
						// 	? []
						// 	: [
						// 			{
						// 				id: 'join',
						// 				dropdown: {
						// 					item: {
						// 						text: 'Объединить',
						// 						action: () =>
						// 							NiceModal.show(JoinResourceRequestsDialog, {
						// 								ids,
						// 								onSuccess: () => setSelected({}),
						// 							}),
						// 					},
						// 				},
						// 				button: {
						// 					props: {
						// 						children: 'Объединить',
						// 						onClick: () =>
						// 							NiceModal.show(JoinResourceRequestsDialog, {
						// 								ids,
						// 								onSuccess: () => setSelected({}),
						// 							}),
						// 					},
						// 				},
						// 			},
						// 		]),
						...(!selectedRows.every(
							(row) => row.projectId === selectedRows[0]?.projectId,
						)
							? []
							: [
									{
										id: 'create-order',
										dropdown: {
											item: {
												text: 'Создать заказ',
												action: () =>
													NiceModal.show(CreateSupplyOrderModal, {
														initialResources: selectedRows.map((r) => ({
															...r,
															actualVolume: r.actualVolume - r.orderedVolume,
														})),
														resources: (resources ?? []).filter(
															(r) => r.actualVolume - r.orderedVolume > 0,
														),
														projectId: projectId ?? selectedProjectId,
														onSuccess: () => setSelected({}),
													}),
											},
										},
										button: {
											props: {
												children: 'Создать заказ',
												onClick: () =>
													NiceModal.show(CreateSupplyOrderModal, {
														initialResources: selectedRows.map((r) => ({
															...r,
															actualVolume: r.actualVolume - r.orderedVolume,
														})),
														projectId: projectId ?? selectedProjectId,

														resources: (resources ?? [])
															.filter(
																(r) => r.actualVolume - r.orderedVolume > 0,
															)
															.map((r) => ({
																...r,
																actualVolume: Number(
																	(r.actualVolume - r.orderedVolume).toFixed(),
																),
															})),
														onSuccess: () => setSelected({}),
													}),
											},
										},
									},
								]),
						...(selectedRows.some(
							(row) => row.orderIds && row.orderIds.length > 0,
						)
							? []
							: [
									{
										id: 'delete',
										dropdown: {
											item: {
												text: 'Удалить',
												action: () =>
													NiceModal.show(DeleteResourceRequestsModal, {
														ids,
														onSuccess: () => setSelected({}),
													}),
											},
										},
										button: {
											props: {
												children: 'Удалить',
												onClick: () =>
													NiceModal.show(DeleteResourceRequestsModal, {
														ids,
														onSuccess: () => setSelected({}),
													}),
											},
										},
									},
								]),
					]}
				/>
			)}
		</>
	);
}
export function ResourcePlannedLabel({
	value,
	className,
	size = 's',
	...props
}: Omit<LabelProps, 'theme' | 'value' | 'children' | 'size'> & {
	value: boolean;
	size?: 'xs' | 's' | 'm';
}) {
	return (
		<Label size="s" className={cn('rounded-[16px]!', className)} {...props}>
			{value ? 'Плановый' : 'Внеплановый'}
		</Label>
	);
}
export function OrderLabel({
	orderId,
	orderTitle,
	projectId,
}: { projectId?: number; orderId: number; orderTitle: string }) {
	return (
		<Tooltip content="Нажмите для просмотра информации о заказе" openDelay={0}>
			<button
				type="button"
				// onClick={() =>
				// 	NiceModal.show(OrderModal, {
				// 		orderId,
				// 		orderTitle,
				// 		projectId,
				// 	})
				// }
			>
				<Label
					className="cursor-pointer! rounded-[16px]!"
					size="xs"
					theme="info"
				>
					В заказе
				</Label>
			</button>
		</Tooltip>
	);
}
export function BatchLabel({
	batchNumber,
	resources,
}: { resources: ProjectResourceEntity[]; batchNumber: number }) {
	return (
		<Tooltip
			content="Нажмите для просмотра информации о всех партиях"
			openDelay={0}
		>
			<button
				type="button"
				onClick={() =>
					NiceModal.show(ResourceRequestBatchesModal, {
						data: resources,
					})
				}
			>
				<Label className="rounded-[16px]!" size="xs">
					Партия ({batchNumber})
				</Label>
			</button>
		</Tooltip>
	);
}

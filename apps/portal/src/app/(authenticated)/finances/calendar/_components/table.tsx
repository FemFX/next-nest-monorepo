'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Table, useTable } from '@gravity-ui/table';
import { ExpandedState, Row } from '@gravity-ui/table/tanstack';
import { ArrowToggle, Button, DropdownMenu } from '@gravity-ui/uikit';
import { useGetPlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import { PlanPaymentEntity } from '@manage-easy/sdk/types';
import { useState } from 'react';

const CreateCashFlowModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-cash-flow').then(
		(e) => e.CreateCashFlowModal,
	),
);

interface Item extends PlanPaymentEntity {
	subRows: Item[];
}

export const PlanPaymentTable = () => {
	const [expanded, setExpanded] = useState<ExpandedState>({});

	const { data } = useGetPlanPayments(
		{},
		{
			query: {
				select: (data) =>
					data.map(({ cashFlows, ...rest }) => ({
						...rest,
						subRows: cashFlows,
					})),
			},
		},
	);
	const items = data as unknown as Item[];

	const table = useTable({
		columns: [
			{
				id: 'expander',
				header: '',
				size: 35,
				cell: ({ row }) =>
					row.getCanExpand() ? (
						<div className="flex items-center justify-center">
							<Button
								className="size-[32px]! flex items-center justify-center"
								size="s"
								type="button"
								view="flat-secondary"
								onClick={row.getToggleExpandedHandler()}
							>
								<ArrowToggle
									direction={row.getIsExpanded() ? 'bottom' : 'right'}
								/>
							</Button>
						</div>
					) : null,
			},
			{
				accessorKey: 'title',
				header: 'Название',
			},
			{
				accessorKey: 'amount',
				header: 'Сумма',
			},
			{
				size: 50,
				id: 'actions',
				header: '',
				cell: ({ row }) => (
					<DropdownMenu
						items={[
							{
								text: 'Добавить ДДС',
								action: () =>
									NiceModal.show(CreateCashFlowModal, {
										planPaymentId: row.original.id,
									}),
							},
						]}
					/>
				),
			},
		],
		data: items ?? [],
		enableExpanding: true,
		getSubRows: (item) => ('subRows' in item ? item.subRows : undefined),
		onExpandedChange: setExpanded,
		state: {
			expanded,
		},
	});
	const getGroupTitle = (row: Row<Item>) => row.getValue<string>('title');
	return (
		<div className="overflow-y-scroll rounded-[12px] bg-white">
			<Table
				stickyHeader
				headerCellClassName="content-center! align-middle!"
				cellClassName="content-center! align-middle!"
				headerClassName="h-[40px]!"
				rowClassName="h-[40px]!"
				table={table}
				className="w-full"
				getGroupTitle={getGroupTitle}
			/>
		</div>
	);
};

'use client';

import { CreateCashFlowButton } from '@/app-configuration/create-buttons/create-cash-flow-button';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Pencil, TrashBin } from '@gravity-ui/icons';
import { DropdownMenu, Icon, Text } from '@gravity-ui/uikit';
import { BaseAgGridAdapter, EmptyColumnSymbol } from '@manage-easy/data-table';
import { useGetCashFlows } from '@manage-easy/sdk/hooks/cashFlows';
import { CashFlowEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';

const UpdateCashFlowModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-cash-flow').then(
		(e) => e.UpdateCashFlowModal,
	),
);
const DeleteCashFlowDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-cash-flow').then(
		(e) => e.DeleteCashFlowDialog,
	),
);

export const CashFlowsView = ({ transactionId }: { transactionId: number }) => {
	const { data, isLoading } = useGetCashFlows({ transactionId });

	return (
		<>
			<div className="mb-[12px] flex items-center justify-between">
				<Text variant="subheader-3">Движение денежных средств (ДДС)</Text>
				<CreateCashFlowButton
					title="Новая статья"
					transactionId={transactionId}
				/>
			</div>
			<BaseAgGridAdapter
				className="h-[400px]!"
				loading={isLoading}
				rowData={data ?? []}
				autoSizeStrategy={{
					type: 'fitGridWidth',
				}}
				columnDefs={[
					{
						field: 'article.title',
						headerName: 'Статья',
					},
					{
						field: 'amount',
						headerName: 'Сумма',
						cellRenderer: ({ data }: { data: CashFlowEntity }) =>
							formatPrice(data.amount),
					},
					{
						colId: 'relation',
						headerName: 'Проект',
						cellRenderer: ({ data }: { data: CashFlowEntity }) => {
							const { entityTitle, architecturalProjectId, projectId } = data;

							if (projectId) {
								return (
									<LinkButton href={routes.constructionProject(projectId)}>
										Стр: {entityTitle}
									</LinkButton>
								);
							}
							if (architecturalProjectId) {
								return (
									<LinkButton
										href={routes.architecturalProject(architecturalProjectId)}
									>
										Арх: {entityTitle}
									</LinkButton>
								);
							}

							return EmptyColumnSymbol;
						},
					},
					{
						colId: 'stage',
						headerName: 'Этап',
						cellRenderer: ({ data }: { data: CashFlowEntity }) =>
							data.paymentStageTitle || data.projectStageTitle,
					},
					{
						field: 'comment',
						headerName: 'Примечание',
					},
					{
						colId: 'actions',
						headerName: '',
						filter: null,
						width: 80,
						pinned: 'right',
						cellRenderer: ({ data }: { data: CashFlowEntity }) => (
							<DropdownMenu
								items={[
									{
										text: 'Редактировать',
										iconStart: <Icon data={Pencil} size={15} />,
										action: () =>
											NiceModal.show(UpdateCashFlowModal, {
												cashFlowId: data.id,
												initial: data,
											}),
									},
									{
										text: 'Удалить',
										action: () =>
											NiceModal.show(DeleteCashFlowDialog, {
												cashFlowId: data.id,
											}),
										iconStart: <Icon data={TrashBin} size={15} />,
										theme: 'danger' as const,
									},
								]}
							/>
						),
					},
				]}
			/>
		</>
	);
};

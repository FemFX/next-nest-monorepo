import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Table } from '@gravity-ui/uikit';
import { useGetCashFlows } from '@manage-easy/sdk/hooks/cashFlows';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

export const ProjectStageCashFlowsModal = NiceModal.create<{
	projectStageId?: number;
	onSuccess?: () => void;
}>(({ projectStageId, onSuccess }) => {
	const { data } = useGetCashFlows({ projectStageId });
	const modal = useModal();

	return (
		<BaseDialogWrapper size="l" title="Движение денежных средств">
			<Table
				data={data ?? []}
				columns={[
					{
						id: 'transaction',
						name: 'Транзакция',
						template: ({ transactionTitle }) => transactionTitle,
					},
					{
						id: 'amount',
						name: 'Сумма',
						template: ({ amount }) => formatPrice(amount),
					},
					{
						id: 'amount',
						name: 'Дата начисление',
						template: ({ accrualDate }) => formatDateDefault(accrualDate),
					},
					{
						id: 'comment',
						name: 'Примечание',
						template: ({ comment, transactionComment }) =>
							comment || transactionComment || '-',
					},
				]}
			/>
		</BaseDialogWrapper>
	);
});

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import {
	type TransactionEntity,
	TransactionType,
} from '@manage-easy/sdk/types';

import { CreateTransactionForm } from '@/app-configuration/forms/create-transaction-form';
import { Dialog } from '@gravity-ui/uikit';

export const CreateTransactionModal = NiceModal.create<{
	type: 'income' | 'outcome' | 'transfer';
	onSuccess?: (data?: TransactionEntity) => void;
	toAccountId?: number;
	fromAccountId?: number;
	paymentStageId?: number;
	projectId?: number;
	architecturalProjectId?: number;
	counterpartyId?: number;
	date?: string;
	amount?: number;
}>(
	({
		type,
		amount,
		onSuccess,
		fromAccountId,
		toAccountId,
		paymentStageId,
		projectId,
		architecturalProjectId,
		date,
		counterpartyId,
	}) => {
		const modal = useModal();

		return (
			<Dialog
				open={modal.visible}
				onClose={modal.hide}
				contentOverflow="auto"
				className="rounded-[16px]! create-dialog-modal"
			>
				<Dialog.Header
					caption={
						type === 'transfer'
							? 'Перевод'
							: type === 'income'
								? 'Поступление'
								: 'Расход'
					}
				/>
				<Dialog.Body>
					<CreateTransactionForm
						type={
							type === 'transfer'
								? 'transfer'
								: type === 'income'
									? TransactionType.Income
									: TransactionType.Outcome
						}
						counterpartyId={counterpartyId}
						date={date}
						amount={amount}
						fromAccountId={fromAccountId}
						toAccountId={toAccountId}
						projectId={projectId}
						architecturalProjectId={architecturalProjectId}
						paymentStageId={paymentStageId}
						onSuccess={async (data) => {
							onSuccess?.(data);
							await modal.hide();
						}}
					/>
				</Dialog.Body>
			</Dialog>
		);
	},
);

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog } from '@gravity-ui/uikit';
import {
	type TransactionEntity,
	TransactionType,
} from '@manage-easy/sdk/types';
import { CreateImprestFundForm } from '../forms/create-imprest-fund-form';

export const CreateImprestFundModal = NiceModal.create<{
	type: 'income' | 'outcome' | 'betray' | 'return';
	toAccountId?: number;
	fromAccountId?: number;
	paymentStageId?: number;
	projectId?: number;
	architecturalProjectId?: number;
	date?: string;
	amount?: number;
	onSuccess?: (data?: TransactionEntity) => void;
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
						type === 'betray'
							? 'Выдать деньги на подотчетный счет'
							: type === 'return'
								? 'Вернуть деньги с подотчетного счета'
								: type === 'income'
									? 'Поступление'
									: 'Расход'
					}
				/>
				<Dialog.Body>
					<CreateImprestFundForm
						type={
							type === 'return'
								? 'return'
								: type === 'betray'
									? 'betray'
									: type === 'income'
										? TransactionType.Income
										: TransactionType.Outcome
						}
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

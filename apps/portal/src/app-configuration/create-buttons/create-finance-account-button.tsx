'use client';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { FinancialAccountEntity } from '@manage-easy/sdk/types';

import { CreateBankAccountForm } from '@/app-configuration/forms/create-bank-account-form';
import { CreateButton } from '@/components/ui/create-button';
import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';
import Can from '@/lib/casl/components/can';

export const CreateBankAccountModal = NiceModal.create<{
	onSuccess?: (data?: FinancialAccountEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<DialogWrapper
			isOpen={modal.visible}
			title="Новый счет"
			onClose={() => modal.hide()}
		>
			<CreateBankAccountForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</DialogWrapper>
	);
});

export function CreateFinanceAccountButton({
	isFlat = false,
	onSuccess,
	counterpartyId,
	size,
	width,
}: {
	isFlat?: boolean;
	onSuccess?: (data?: FinancialAccountEntity) => void;
	counterpartyId?: number;
	size?: ButtonSize;
	width?: 'max' | 'auto';
}) {
	return (
		<Can I="create" a="FinancialAccount">
			<CreateButton
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				width={width}
				onClick={() =>
					NiceModal.show(CreateBankAccountModal, { onSuccess, counterpartyId })
				}
			>
				Новый счет
			</CreateButton>
		</Can>
	);
}

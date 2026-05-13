'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import { ButtonSize } from '@gravity-ui/uikit';
import { TransactionType } from '@manage-easy/sdk/types';

const CreateCashFlowModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-cash-flow').then(
		(e) => e.CreateCashFlowModal,
	),
);

export function CreateCashFlowButton({
	transactionId,
	planPaymentId,
	size,
	title,
	type,
}: {
	transactionId?: number;
	planPaymentId?: number;
	title?: string;
	size?: ButtonSize;
	type?: TransactionType;
}) {
	return (
		<Can I="create" a="Transaction">
			<CreateButton
				size={size ?? 'l'}
				onClick={() =>
					NiceModal.show(CreateCashFlowModal, {
						transactionId,
						planPaymentId,
					})
				}
			>
				{title || 'Новая операция'}
			</CreateButton>
		</Can>
	);
}

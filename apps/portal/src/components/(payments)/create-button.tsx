'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import { DropdownMenu } from '@gravity-ui/uikit';
import { TransactionType } from '@manage-easy/sdk/types';

const CreateTransactionModal = dynamicComponent(() =>
	import('./modal').then((e) => e.CreateFinanceTransactionModal),
);

export function CreateTransactionButton({
	projectId,
	architecturalProjectId,
	orderId,
	size,
}: {
	projectId?: number;
	architecturalProjectId?: number;
	orderId?: number;
	size?: 'm' | 's' | 'l';
}) {
	return (
		<Can I="create" a="Transaction">
			<DropdownMenu
				size={size ?? 'm'}
				items={[
					{
						action: () =>
							NiceModal.show(CreateTransactionModal, {
								projectId,
								architecturalProjectId,
								orderId,
								type: TransactionType.Income,
							}),
						text: 'Поступление',
					},
					{
						action: () =>
							NiceModal.show(CreateTransactionModal, {
								projectId,
								architecturalProjectId,
								orderId,
								type: TransactionType.Outcome,
							}),
						text: 'Расход',
					},
				]}
				renderSwitcher={({ onClick }) => (
					<CreateButton size={size ?? 'm'} onClick={onClick}>
						Фактический платеж
					</CreateButton>
				)}
			/>
		</Can>
	);
}

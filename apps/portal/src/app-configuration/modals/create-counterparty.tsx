import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type {
	CounterpartyCategory,
	CounterpartyEntity,
} from '@manage-easy/sdk/types';

import { CreateCounterpartyForm } from '@/app-configuration/forms/create-counterparty-form';

import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const CreateCounterpartyModal = NiceModal.create<{
	onSuccess?: (data?: CounterpartyEntity) => void;
	categories?: CounterpartyCategory[];
}>(({ onSuccess, categories }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новый контрагент">
			<CreateCounterpartyForm
				categories={categories}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});

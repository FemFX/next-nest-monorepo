'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonButtonProps } from '@gravity-ui/uikit';
import type {
	CounterpartyCategory,
	CounterpartyEntity,
} from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateCounterpartyModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-counterparty').then(
		(e) => e.CreateCounterpartyModal,
	),
);

export function CreateCounterpartyButton({
	onSuccess,
	categories,
	...props
}: {
	onSuccess?: (data?: CounterpartyEntity) => void;
	categories?: CounterpartyCategory[];
} & ButtonButtonProps) {
	return (
		<Can I="create" a="Counterparty">
			<CreateButton
				size="l"
				{...props}
				onClick={() =>
					NiceModal.show(CreateCounterpartyModal, { onSuccess, categories })
				}
			>
				Новый контрагент
			</CreateButton>
		</Can>
	);
}

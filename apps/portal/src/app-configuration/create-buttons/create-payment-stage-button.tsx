'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';

import { dynamicComponent } from '@/utils/dynamic-component';
import { ButtonSize } from '@gravity-ui/uikit';

// import Can from '@/lib/casl/components/can';

const CreatePaymentStageModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-payment-stage').then(
		(e) => e.CreatePaymentStageModal,
	),
);

export function CreatePaymentStageButton({
	hideText = false,
	projectId,
	architecturalProjectId,
	size,
}: {
	hideText?: boolean;
	projectId?: number;
	architecturalProjectId?: number;
	title?: string;
	size?: ButtonSize;
}) {
	return (
		// <Can I="create" a="PlanPayment">

		// </Can>
		<CreateButton
			size={size ?? 'l'}
			onClick={() =>
				NiceModal.show(CreatePaymentStageModal, {
					projectId,
					architecturalProjectId,
				})
			}
		>
			Новый этап оплаты
		</CreateButton>
	);
}

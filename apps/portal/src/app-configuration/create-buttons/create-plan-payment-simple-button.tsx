'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';

import { dynamicComponent } from '@/utils/dynamic-component';
import { ButtonSize } from '@gravity-ui/uikit';

// import Can from '@/lib/casl/components/can';

const CreatePlanPaymentSimpleModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-plan-simple-payment').then(
		(e) => e.CreatePlanPaymentSimpleModal,
	),
);

export function CreatePlanPaymentSimpleButton({
	hideText = false,
	title,
	size,
	amount,
	orderId,
}: {
	hideText?: boolean;
	amount: number;
	title?: string;
	size?: ButtonSize;
	orderId?: number;
}) {
	return (
		// <Can I="create" a="PlanPayment">

		// </Can>
		<CreateButton
			size={size ?? 'l'}
			onClick={() =>
				NiceModal.show(CreatePlanPaymentSimpleModal, {
					amount,
					title,
					orderId,
				})
			}
		>
			{!hideText && 'Новый этап оплаты'}
		</CreateButton>
	);
}

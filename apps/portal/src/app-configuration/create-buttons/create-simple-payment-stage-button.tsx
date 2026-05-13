'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';

import { dynamicComponent } from '@/utils/dynamic-component';
import { ButtonSize } from '@gravity-ui/uikit';

// import Can from '@/lib/casl/components/can';

const CreatePlanPaymentModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-plan-payment').then(
		(e) => e.CreatePlanPaymentModal,
	),
);

export function CreatePlanPaymentButton({
	hideText = false,
	title,
	size,
}: {
	hideText?: boolean;
	title?: string;
	size?: ButtonSize;
}) {
	return (
		// <Can I="create" a="PlanPayment">

		// </Can>
		<CreateButton
			size={size ?? 'l'}
			onClick={() => NiceModal.show(CreatePlanPaymentModal)}
		>
			{!hideText && (title ?? 'Новый этап оплаты')}
		</CreateButton>
	);
}

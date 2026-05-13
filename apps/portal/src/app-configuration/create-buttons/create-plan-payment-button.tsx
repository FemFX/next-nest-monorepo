'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';

import { dynamicComponent } from '@/utils/dynamic-component';
import { ButtonSize } from '@gravity-ui/uikit';
import { PlanPaymentType } from '@manage-easy/sdk/types';

// import Can from '@/lib/casl/components/can';

const CreatePlanPaymentModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-plan-payment').then(
		(e) => e.CreatePlanPaymentModal,
	),
);

export function CreatePlanPaymentButton({
	hideText = false,
	projectId,
	architecturalProjectContractId,
	architecturalProjectId,
	orderId,
	projectAgreementId,
	projectContractId,
	workActId,
	size,
	type,
}: {
	type: PlanPaymentType;
	hideText?: boolean;
	projectId?: number;
	architecturalProjectId?: number;
	orderId?: number;
	workActId?: number;
	projectAgreementId?: number;
	projectContractId?: number;
	architecturalProjectContractId?: number;
	title?: string;
	size?: ButtonSize;
}) {
	return (
		// <Can I="create" a="PlanPayment">

		// </Can>
		<CreateButton
			size={size ?? 'l'}
			onClick={() =>
				NiceModal.show(CreatePlanPaymentModal, {
					type,
					projectId,
					architecturalProjectContractId,
					architecturalProjectId,
					orderId,
					projectAgreementId,
					projectContractId,
					workActId,
				})
			}
		>
			{!hideText &&
				(type === PlanPaymentType.Income
					? 'Плановое поступление'
					: 'Плановый расход')}
		</CreateButton>
	);
}

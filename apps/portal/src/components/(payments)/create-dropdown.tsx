'use client';

import { CreatePlanPaymentModal } from '@/app-configuration/modals/create-plan-payment';
import { CreateButton } from '@/components/ui/create-button';
import NiceModal from '@ebay/nice-modal-react';
import { DropdownMenu } from '@gravity-ui/uikit';
import { PlanPaymentType } from '@manage-easy/sdk/types';

export const CreatePlanPaymentDropdown = ({
	projectId,
	architecturalProjectId,
	orderId,
	workActId,
	size,
}: {
	projectId?: number;
	architecturalProjectId?: number;
	orderId?: number;
	workActId?: number;
	size?: 'l' | 'm' | 's';
}) => {
	return (
		<DropdownMenu
			size={size ?? 'm'}
			items={[
				{
					action: () =>
						NiceModal.show(CreatePlanPaymentModal, {
							projectId,
							architecturalProjectId,
							orderId,
							workActId,
							type: PlanPaymentType.Income,
						}),
					text: 'Поступление',
				},
				{
					action: () =>
						NiceModal.show(CreatePlanPaymentModal, {
							projectId,
							architecturalProjectId,
							orderId,
							type: PlanPaymentType.Income,
						}),
					text: 'Расход',
				},
			]}
			renderSwitcher={({ onClick }) => {
				return (
					<CreateButton size={size ?? 'm'} onClick={onClick}>
						Новый платеж
					</CreateButton>
				);
			}}
		/>
	);
};

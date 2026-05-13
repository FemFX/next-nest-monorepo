import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';
import { useForm } from '@manage-easy/hook-forms';
import { PlanPaymentType } from '@manage-easy/sdk/types';
import { CreatePlanPaymentForm } from '../forms/create-plan-payment-form';

export const CreatePlanPaymentModal = NiceModal.create<{
	projectId?: number;
	architecturalProjectId?: number;
	orderId?: number;
	workActId?: number;
	projectAgreementId?: number;
	projectContractId?: number;
	architecturalProjectContractId?: number;
	type: PlanPaymentType;
}>(
	({
		type,
		projectId,
		architecturalProjectId,
		orderId,
		architecturalProjectContractId,
		projectAgreementId,
		projectContractId,
		workActId,
	}) => {
		const modal = useModal();
		const form = useForm<{ id: number | null }>({
			mode: 'onChange',
			defaultValues: { id: null },
		});
		const id = form.watch('id');

		return (
			<DialogWrapper
				isOpen={modal.visible}
				title="Новый плановый платеж"
				onClose={async () => {
					form.setValue('id', null);
					await modal.hide();
				}}
				size="m"
			>
				<CreatePlanPaymentForm
					type={type}
					onSuccess={async () => {
						form.setValue('id', null);
						await modal.hide();
					}}
					projectId={projectId}
					architecturalProjectId={architecturalProjectId}
					orderId={orderId}
					architecturalProjectContractId={architecturalProjectContractId}
					projectAgreementId={projectAgreementId}
					projectContractId={projectContractId}
					workActId={workActId}
				/>
			</DialogWrapper>
		);
	},
);

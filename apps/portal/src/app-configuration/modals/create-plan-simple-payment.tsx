import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useCreatePlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import { CreatePlanPaymentsForm } from '../forms/create-plan-payment-simple-form';

export const CreatePlanPaymentSimpleModal = NiceModal.create<{
	amount: number;
	title: string;
	orderId?: number;
}>(({ orderId, amount, title }) => {
	const modal = useModal();
	const { mutateAsync: createPlanPayments, isPending } = useCreatePlanPayments({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseDialogWrapper title="Новый этап оплаты" size="m">
			<CreatePlanPaymentsForm
				orderId={orderId}
				amount={amount}
				title={title}
				isPending={isPending}
				onSubmit={(data) => createPlanPayments({ data })}
			/>
		</BaseDialogWrapper>
	);
});

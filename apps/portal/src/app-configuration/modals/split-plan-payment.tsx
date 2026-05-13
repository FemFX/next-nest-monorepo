import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { LayoutSplitColumns } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { useSplitPlanPayment } from '@manage-easy/sdk/hooks/planPayments';
import { SplitPlanPaymentForm } from '../forms/split-plan-payment-form';

export const SplitPlanPaymentModal = NiceModal.create<{
	paymentId: number;
	amount: number;
}>(({ amount, paymentId }) => {
	const modal = useModal();

	const { mutateAsync: splitPlanPayment, isPending } = useSplitPlanPayment({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseDialogWrapper title="Разделить платеж" size="s">
			<SplitPlanPaymentForm
				paymentId={paymentId}
				amount={amount}
				isPending={isPending}
				onSubmit={(data) => splitPlanPayment({ data, id: paymentId })}
			/>
		</BaseDialogWrapper>
	);
});

export function SplitPlanPaymentButton({
	id,
	amount,
}: {
	id: number;
	amount: number;
}) {
	return (
		<>
			<Button
				onClick={() =>
					NiceModal.show(SplitPlanPaymentModal, {
						paymentId: id,
						amount,
					})
				}
				size="xs"
			>
				<Icon data={LayoutSplitColumns} />
			</Button>
		</>
	);
}

import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import {
	DatePicker,
	FormField,
	useForm,
	zodResolver,
} from '@manage-easy/hook-forms';
import { useUpdateSupplyOrder } from '@manage-easy/sdk/hooks/supplyOrders';
import {
	SupplyOrderStatus,
	UpdateSupplyOrderDto,
} from '@manage-easy/sdk/types';
import { updateSupplyOrderDtoSchema } from '@manage-easy/sdk/zod';
import { supplyOrderStatusMapper } from '../mappers/supply-order-status';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const UpdateSupplyOrderStatusDialog = NiceModal.create<{
	orderId: number;
	status: SupplyOrderStatus;
}>(({ orderId, status }) => {
	const modal = useModal();

	const { mutateAsync: updateSupplyOrder, isPending } = useUpdateSupplyOrder({
		mutation: {
			onSuccess: modal.hide,
		},
	});
	if (status === SupplyOrderStatus.InProduction) {
		return (
			<BaseDialogWrapper
				title={`Вы действительно хотите сменить статус на "${supplyOrderStatusMapper[status]}"?`}
				size="s"
			>
				<UpdateSupplyOrderStatusForm orderId={orderId} onSuccess={modal.hide} />
			</BaseDialogWrapper>
		);
	}

	return (
		<BaseConfirmDialog
			message={`Вы действительно хотите сменить статус на "${supplyOrderStatusMapper[status]}"?`}
			onSuccess={() => updateSupplyOrder({ id: orderId, data: { status } })}
			isLoading={isPending}
		/>
	);
});
function UpdateSupplyOrderStatusForm({
	onSuccess,
	orderId,
}: { orderId: number; onSuccess: () => void }) {
	const { mutateAsync: updateSupplyOrder, isPending } = useUpdateSupplyOrder({
		mutation: {
			onSuccess,
		},
	});
	const form = useForm<UpdateSupplyOrderDto>({
		resolver: zodResolver(updateSupplyOrderDtoSchema),
		mode: 'onChange',
		defaultValues: {
			status: SupplyOrderStatus.InProduction,
		},
	});
	const productionStartDate = form.watch('productionStartDate');
	return (
		<FormWrapper
			disabled={!productionStartDate}
			submitButtonText="Сохранить"
			form={form}
			onSubmit={(data) =>
				updateSupplyOrder({
					id: orderId,
					data: {
						status: data.status,
						productionStartDate: data.productionStartDate,
					},
				})
			}
		>
			<FormField required label="Дата начала производства">
				<DatePicker
					className="w-full!"
					control={form.control}
					name="productionStartDate"
				/>
			</FormField>
		</FormWrapper>
	);
}

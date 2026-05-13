import { zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { useUpdateSupplyOrder } from '@manage-easy/sdk/hooks/supplyOrders';
import { UpdateSupplyOrderDto } from '@manage-easy/sdk/types';
import { updateSupplyOrderDtoSchema } from '@manage-easy/sdk/zod';

export function UpdateSupplyOrderItemForm({
	onSuccess,
	itemId,
	maxQuantity,
}: {
	onSuccess?: () => void;
	itemId: number;
	maxQuantity: number;
}) {
	const form = useForm<UpdateSupplyOrderDto>({
		resolver: zodResolver(updateSupplyOrderDtoSchema),
		mode: 'onChange',
		defaultValues: {
			// factQuantity: maxQuantity,
			// acceptedAt: new Date(),
		},
	});

	const { mutateAsync: updateSupplyOrderItem } = useUpdateSupplyOrder({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
				form.reset();
			},
		},
	});
	return (
		<FormWrapper
			form={form}
			onSubmit={(data) => updateSupplyOrderItem({ data, id: itemId })}
		>
			<div className="flex flex-col gap-4">
				{/* <FormField label="Кол-во">
					<NumberInput
						max={maxQuantity}
						control={form.control}
						name="factQuantity"
						placeholder="Введите кол-во"
					/>
				</FormField>
				<FormField label="Был ли дефект?">
					<Switch control={form.control} name="hasDefect" />
				</FormField> */}
			</div>
		</FormWrapper>
	);
}

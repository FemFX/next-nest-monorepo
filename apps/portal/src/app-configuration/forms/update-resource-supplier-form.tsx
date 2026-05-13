import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, NumberInput, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateResourceSupplier } from '@manage-easy/sdk/hooks/resourceSuppliers';
import type {
	SupplierOnResourceEntity,
	UpdateSupplierOnResourceDto,
} from '@manage-easy/sdk/types';
import { updateSupplierOnResourceDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function EditSupplierOnResourceForm({
	supplierOnResource,
	onClose,
}: {
	supplierOnResource: SupplierOnResourceEntity;
	onClose: () => void;
}) {
	const form = useForm<UpdateSupplierOnResourceDto>({
		resolver: zodResolver(updateSupplierOnResourceDtoSchema),
		mode: 'onChange',
		defaultValues: {
			unitPrice: supplierOnResource.unitPrice,
			url: supplierOnResource.url,
		},
	});

	const { mutateAsync: updateSupplierOnResource } = useUpdateResourceSupplier({
		mutation: {
			onSuccess: async () => {
				onClose();
				form.reset();
			},
		},
	});

	return (
		<FormWrapper
			onClose={() => {
				form.reset({
					unitPrice: supplierOnResource.unitPrice,
					url: supplierOnResource.url,
				});
				onClose();
			}}
			submitButtonText="Обновить"
			form={form}
			onSubmit={(data) =>
				updateSupplierOnResource({
					data: {
						...data,
						url: data.url === '' ? null : data.url,
					},
					resourceId: supplierOnResource.resourceId,
					supplierId: supplierOnResource.supplier.id,
				})
			}
		>
			<div className="grid grid-cols-1 gap-4">
				<FormField label="Цена, ед">
					<NumberInput priceFormat control={form.control} name="unitPrice" />
				</FormField>
				<FormField label="Ссылка">
					<TextInput control={form.control} name="url" hasClear />
				</FormField>
			</div>
		</FormWrapper>
	);
}

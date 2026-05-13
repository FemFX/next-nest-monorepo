import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, NumberInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateWorkSubcontractor } from '@manage-easy/sdk/hooks/workSubcontractors';
import type {
	SubcontractorOnWorkEntity,
	UpdateSubcontractorOnWorkDto,
} from '@manage-easy/sdk/types';
import { updateSubcontractorOnWorkDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function EditSubcontractorOnWorkForm({
	subcontractorOnWork,
	onClose,
}: {
	subcontractorOnWork: SubcontractorOnWorkEntity;
	onClose: () => void;
}) {
	const form = useForm<UpdateSubcontractorOnWorkDto>({
		resolver: zodResolver(updateSubcontractorOnWorkDtoSchema),
		mode: 'onChange',
		defaultValues: {
			unitPrice: subcontractorOnWork.unitPrice,
		},
	});

	const { mutateAsync: updateSubcontractorOnWork } = useUpdateWorkSubcontractor(
		{
			mutation: {
				onSuccess: async () => {
					onClose();
					form.reset();
				},
			},
		},
	);
	return (
		<FormWrapper
			onClose={() => {
				form.reset({
					unitPrice: subcontractorOnWork.unitPrice,
				});
				onClose();
			}}
			submitButtonText="Обновить"
			form={form}
			onSubmit={(data) =>
				updateSubcontractorOnWork({
					data,
					workId: subcontractorOnWork.workId,
					subcontractorId: subcontractorOnWork.subcontractor.id,
				})
			}
		>
			<div className="grid grid-cols-1 gap-4">
				<FormField label="Цена, ед">
					<NumberInput control={form.control} name="unitPrice" priceFormat />
				</FormField>
			</div>
		</FormWrapper>
	);
}

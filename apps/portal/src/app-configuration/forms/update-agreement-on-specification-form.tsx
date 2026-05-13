import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import type { UpdateProjectAgreementOnSpecificationLineDto } from '@manage-easy/sdk/types';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { useUpdateProjectAgreementOnSpecificationLine } from '@manage-easy/sdk/hooks/projectAgreementsOnSpecificationLines';
import { updateProjectAgreementOnSpecificationLineDtoSchema } from '@manage-easy/sdk/zod';

export function UpdateAgreementOnSpecificationForm({
	agreementId,
	lineId,
	onSuccess,
	initial,
}: {
	agreementId: number;
	initial: string;
	lineId: number;
	onSuccess?: () => void;
}) {
	const form = useForm<UpdateProjectAgreementOnSpecificationLineDto>({
		resolver: zodResolver(updateProjectAgreementOnSpecificationLineDtoSchema),
		mode: 'onChange',
		defaultValues: { value: initial },
	});

	const { mutateAsync: updateProjectAgreementOnSpecificationLine } =
		useUpdateProjectAgreementOnSpecificationLine({
			mutation: {
				onSuccess: async () => {
					form.reset();
					onSuccess?.();
				},
			},
		});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				updateProjectAgreementOnSpecificationLine({
					agreementId,
					lineId,
					data: { value: data.value },
				})
			}
			submitButtonText="Сохранить"
		>
			<FormField label="Значение" required>
				<TextInput control={form.control} name="value" />
			</FormField>
		</FormWrapper>
	);
}

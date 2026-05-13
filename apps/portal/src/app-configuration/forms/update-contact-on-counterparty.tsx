import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateCounterpartyContact } from '@manage-easy/sdk/hooks/counterpartyContacts';
import type { UpdateContactOnCounterpartyDto } from '@manage-easy/sdk/types';
import { updateContactOnCounterpartyDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function UpdateContactOnCounterpartyForm({
	onSuccess,
	counterpartyId,
	contactId,
	initial,
}: {
	onSuccess?: () => void;
	counterpartyId: number;
	contactId: number;
	initial: UpdateContactOnCounterpartyDto;
}) {
	const form = useForm<UpdateContactOnCounterpartyDto>({
		resolver: zodResolver(updateContactOnCounterpartyDtoSchema),
		mode: 'onChange',
		defaultValues: initial,
	});

	const { mutateAsync: updateContactOnCounterparty } =
		useUpdateCounterpartyContact({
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
			onSubmit={(data) =>
				updateContactOnCounterparty({ data, counterpartyId, contactId })
			}
		>
			<div className="flex flex-col gap-4">
				<FormField label="Примечание">
					<TextInput
						control={form.control}
						name="comment"
						placeholder="Введите примечание"
					/>
				</FormField>
			</div>
		</FormWrapper>
	);
}

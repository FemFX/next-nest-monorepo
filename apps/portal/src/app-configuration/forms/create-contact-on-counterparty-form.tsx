import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateCounterpartyContact } from '@manage-easy/sdk/hooks/counterpartyContacts';
import type { CreateContactOnCounterpartyDto } from '@manage-easy/sdk/types';
import { createContactOnCounterpartyDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { ContactSelect } from '../form-controls-hooked/contact';

export function CreateContactOnCounterpartyForm({
	onSuccess,
	counterpartyId,
}: {
	onSuccess?: () => void;
	counterpartyId: number;
}) {
	const form = useForm<CreateContactOnCounterpartyDto>({
		resolver: zodResolver(createContactOnCounterpartyDtoSchema),
		mode: 'onChange',
	});

	const { mutateAsync: createContactOnCounterparty } =
		useCreateCounterpartyContact({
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
			onSubmit={(data) => createContactOnCounterparty({ data, counterpartyId })}
		>
			<div className="flex flex-col gap-4">
				<FormField required label="Контакт">
					<ContactSelect
						excludeWithCounterpartyId={counterpartyId}
						onSuccess={(data) => {
							if (data) {
								form.setValue('contactId', data.id);
							}
						}}
						control={form.control}
						name="contactId"
						placeholder="Выберите контакт"
					/>
				</FormField>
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

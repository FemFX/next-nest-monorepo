import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateProjectContacts } from '@manage-easy/sdk/hooks/projectContacts';
import type { CreateProjectContactDto } from '@manage-easy/sdk/types';
import { createProjectContactDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { ContactSelect } from '../form-controls-hooked/contact';

export function CreateProjectContactForm({
	projectId,
	onSuccess,
}: {
	projectId: number;
	onSuccess?: () => void;
}) {
	const form = useForm<CreateProjectContactDto>({
		resolver: zodResolver(createProjectContactDtoSchema),
		mode: 'onChange',
	});

	const { mutateAsync: createProjectContact } = useCreateProjectContacts({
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
			onSubmit={(data) => createProjectContact({ projectId, data })}
		>
			<FormField required label="Контакт" className="overflow-hidden">
				<ContactSelect
					numberValue
					control={form.control}
					name="contactId"
					width="max"
				/>
			</FormField>
			<FormField label="Комментарий">
				<TextInput
					control={form.control}
					name="comment"
					placeholder="Введите комментарий"
				/>
			</FormField>
		</FormWrapper>
	);
}

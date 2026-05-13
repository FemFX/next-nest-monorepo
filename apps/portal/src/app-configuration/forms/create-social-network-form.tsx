import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { Select, zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateContactSocialNetwork } from '@manage-easy/sdk/hooks/contactSocialNetworks';
import { CreateContactSocialNetworkDto } from '@manage-easy/sdk/types';
import { createContactSocialNetworkDtoSchema } from '@manage-easy/sdk/zod';
import { socialNetworkPrefixOptions } from '../mappers/social-networks';

export const CreateSocialNetworkForm = ({
	contactId,
	onSuccess,
}: {
	contactId: number;
	onSuccess: () => void;
}) => {
	const { mutateAsync: createSocialNetwork } = useCreateContactSocialNetwork({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess();
			},
		},
	});

	const form = useForm<CreateContactSocialNetworkDto>({
		resolver: zodResolver(createContactSocialNetworkDtoSchema),
		mode: 'onChange',
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={async (data) => {
				await createSocialNetwork({ id: contactId, data });
				onSuccess();
			}}
		>
			<div className="flex w-full">
				<FormField direction="column" className="basis-1/4" label="Платформа">
					<Select
						options={socialNetworkPrefixOptions}
						className="basis-1/4"
						pin="round-brick"
						control={form.control}
						name="platform"
					/>
				</FormField>
				<FormField direction="column" className="basis-3/4!" label="Логин">
					<TextInput
						pin="brick-round"
						className="basis-3/4!"
						control={form.control}
						name="username"
					/>
				</FormField>
			</div>
		</FormWrapper>
	);
};

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { Select, zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateContactSocialNetwork } from '@manage-easy/sdk/hooks/contactSocialNetworks';
import { UpdateContactSocialNetworkDto } from '@manage-easy/sdk/types';
import { updateContactSocialNetworkDtoSchema } from '@manage-easy/sdk/zod';
import { socialNetworkTypeOptions } from '../mappers/social-networks';

export const UpdateSocialNetworkForm = ({
	initial,
	socialNetworkId,
	onSuccess,
}: {
	initial: UpdateContactSocialNetworkDto;
	socialNetworkId: number;
	onSuccess: () => void;
}) => {
	const { mutateAsync: updateSocialNetwork } = useUpdateContactSocialNetwork({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess();
			},
		},
	});

	const form = useForm<UpdateContactSocialNetworkDto>({
		resolver: zodResolver(updateContactSocialNetworkDtoSchema),
		mode: 'onChange',
		defaultValues: initial,
	});

	return (
		<FormWrapper
			submitButtonText="Сохранить"
			form={form}
			onSubmit={async (data) => {
				await updateSocialNetwork({ id: socialNetworkId, data });
				onSuccess();
			}}
		>
			<FormField label="Логин">
				<TextInput control={form.control} name="username" />
			</FormField>
			<FormField label="Платформа">
				<Select
					options={socialNetworkTypeOptions}
					className="w-full!"
					control={form.control}
					name="platform"
				/>
			</FormField>
		</FormWrapper>
	);
};

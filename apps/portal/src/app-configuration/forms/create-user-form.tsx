import {
	FormField,
	PasswordInput,
	PhoneTextInput,
	Select,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateUser } from '@manage-easy/sdk/hooks/users';
import type { Role, UserEntity } from '@manage-easy/sdk/types';

import { ContactSelect } from '@/app-configuration/form-controls-hooked/contact';
import { roleOptions } from '@/app-configuration/mappers/role';
import { useUser } from '@/components/providers/session.provider';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { PasswordCriteria } from '@/components/ui/password-criteria';
import { useGetContact } from '@manage-easy/sdk/hooks/contacts';
import { useEffect } from 'react';

export function CreateUserForm({
	onSuccess,
}: {
	onSuccess?: (data?: UserEntity) => void;
}) {
	const user = useUser();

	const form = useForm<{
		displayName: string;
		email: string;
		avatarId: string | null;
		contactId: number;
		role: Role;
		password: string;
		phone: string;
	}>({
		mode: 'onChange',
	});

	const { mutateAsync: createUser } = useCreateUser({
		mutation: {
			onSuccess: async (data) => {
				onSuccess?.(data);
				form.reset();
			},
		},
	});

	const password = form.watch('password') ?? '';
	const contactId = form.watch('contactId');
	const email = form.watch('email');
	const displayName = form.watch('displayName');
	const phone = form.watch('phone');

	const { data: contact } = useGetContact(contactId, {
		query: {
			enabled: !!contactId,
			select: (data) => ({
				name: data.name,
				patronymic: data.patronymic,
				email: data.email,
				phone: data.phone,
			}),
		},
	});

	useEffect(() => {
		if (contact) {
			if (!email && contact.email) {
				form.setValue('email', contact.email);
			}
			if (!phone && contact.phone) {
				form.setValue('phone', contact.phone);
			}
			if (!displayName && contact.name && contact.patronymic) {
				form.setValue('displayName', `${contact.name} ${contact.patronymic}`);
			}
		}
	}, [contact, form.setValue, phone, email, displayName]);

	return (
		<FormWrapper form={form} onSubmit={async (data) => createUser({ data })}>
			<FormField label="Контакт">
				<ContactSelect
					control={form.control}
					name="contactId"
					onSuccess={(data) => {
						if (data) {
							form.setValue('contactId', data.id);
						}
					}}
					placeholder="Выберите контакт"
					unassociatedWithUserOnly
				/>
			</FormField>
			<FormField required label="Отображаемое имя">
				<TextInput
					control={form.control}
					name="displayName"
					placeholder="Отображаемое имя"
					rules={{ required: true }}
				/>
			</FormField>
			<FormField required label="Email">
				<TextInput
					control={form.control}
					name="email"
					placeholder="Email"
					rules={{ required: true }}
				/>
			</FormField>
			<FormField label="Телефон">
				<PhoneTextInput control={form.control} name="phone" />
			</FormField>
			<FormField required label="Роль">
				<Select
					control={form.control}
					name="role"
					options={roleOptions.filter(
						(role) =>
							user.role === 'Owner' ||
							!(role.value === 'Admin' || role.value === 'Owner'),
					)}
					placeholder="Выберите роль"
				/>
			</FormField>
			<FormField required label="Пароль">
				<div className="flex flex-col gap-[12px]">
					<PasswordInput
						control={form.control}
						name="password"
						hideCopyButton
						rules={{
							required: true,
							minLength: {
								value: 8,
								message: 'Пароль должен содержать не менее 8 символов',
							},
							validate: {
								hasLowercase: (value) =>
									/[a-z]/.test(value as string) ||
									'Пароль должен содержать хотя бы одну строчную букву',
								hasNumberOrSymbolOrWhitespace: (value) =>
									/[0-9\s\W]/.test(value as string) ||
									'Пароль должен содержать хотя бы одну цифру, символ или пробел',
							},
						}}
						placeholder="Введите пароль"
					/>
					<PasswordCriteria password={password} />
				</div>
			</FormField>
			{/*<AvatarFormInput control={form.control} name="avatar" label="Аватар" />*/}
		</FormWrapper>
	);
}

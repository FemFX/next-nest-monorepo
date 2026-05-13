import { PasswordInput as BasePasswordInput } from '@gravity-ui/uikit';
import { FormField, PasswordInput, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useChangePassword } from '@manage-easy/sdk/hooks/users';
import type { ChangePasswordDto } from '@manage-easy/sdk/types';

import { useUser } from '@/components/providers/session.provider';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { PasswordCriteria } from '@/components/ui/password-criteria';
import { changePasswordDtoSchema } from '@manage-easy/sdk/zod';
import { useState } from 'react';

export function ChangePasswordForm({
	userId,
	onSuccess,
}: {
	userId: number;
	onSuccess?: () => void;
}) {
	const [newPassword2, setNewPassword2] = useState('');
	const user = useUser();
	const form = useForm<ChangePasswordDto>({
		resolver: zodResolver(changePasswordDtoSchema),
		mode: 'onChange',
	});

	const { mutateAsync: changePassword, isPending } = useChangePassword({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	const newPassword = form.watch('newPassword') ?? '';

	return (
		<FormWrapper
			submitButtonText="Сохранить"
			disabled={isPending}
			form={form}
			onSubmit={(data) => changePassword({ id: userId, data })}
		>
			{!user.isAdmin && (
				<FormField required label="Текущий пароль">
					<PasswordInput
						control={form.control}
						name="password"
						rules={{
							minLength: {
								value: 8,
								message: 'Минимальная длина пароля - 8 символов',
							},
						}}
						hideCopyButton
					/>
				</FormField>
			)}
			<FormField required label="Новый пароль">
				<PasswordInput
					control={form.control}
					name="newPassword"
					rules={{
						minLength: {
							value: 8,
							message: 'Минимальная длина пароля - 8 символов',
						},
					}}
					hideCopyButton
				/>
			</FormField>
			<FormField required label="Повторите пароль">
				<BasePasswordInput
					value={newPassword2}
					onUpdate={setNewPassword2}
					name="newPassword2"
					size="l"
					hideCopyButton
					errorMessage="Пароли не совпадают"
					validationState={newPassword !== newPassword2 ? 'invalid' : undefined}
				/>
			</FormField>
			<PasswordCriteria password={newPassword} />
		</FormWrapper>
	);
}

import { FormField, PasswordInput, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useChangePassword } from '@manage-easy/sdk/hooks/users';
import type { ChangePasswordDto } from '@manage-easy/sdk/types';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { PasswordCriteria } from '@/components/ui/password-criteria';
import { changePasswordDtoSchema } from '@manage-easy/sdk/zod';

export function AddPasswordForm({
	userId,
	onSuccess,
}: {
	userId: number;
	onSuccess?: () => void;
}) {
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
			onSubmit={(data) =>
				changePassword({
					id: userId,
					data: { password: newPassword, newPassword },
				})
			}
		>
			<FormField required label="Введите пароль">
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
			<PasswordCriteria password={newPassword} />
		</FormWrapper>
	);
}

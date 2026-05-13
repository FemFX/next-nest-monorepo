'use client';

import {
	Form,
	FormField,
	PasswordInput,
	SubmitButton,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useSignIn } from './use-sign-in';

export function SignInForm() {
	const form = useForm<{
		email: string;
		password: string;
	}>({
		mode: 'onChange',
	});
	const { mutateAsync: signInByCredentials, isPending } = useSignIn({
		mutation: {
			onSuccess: async () => {
				location.replace('/dashboard');
			},
		},
	});

	return (
		<Form
			form={form}
			className="flex flex-col gap-5"
			onSubmit={form.handleSubmit(async (value) => {
				await signInByCredentials({ data: value });
			})}
		>
			<FormField required label="Email" direction="column">
				<TextInput
					control={form.control}
					disabled={isPending}
					name="email"
					type="email"
					rules={{
						required: true,
						pattern: {
							value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
							message: 'Введите действительный email',
						},
					}}
				/>
			</FormField>
			<FormField required label="Пароль" direction="column">
				<PasswordInput
					control={form.control}
					disabled={isPending}
					name="password"
					hideCopyButton
					rules={{
						required: true,
					}}
				/>
			</FormField>
			<SubmitButton className="w-full" loading={isPending} width="max">
				Войти
			</SubmitButton>
		</Form>
	);
}

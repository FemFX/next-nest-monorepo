import { type PropsWithChildren } from 'react';

import { Button } from '@gravity-ui/uikit';
import { Form, SubmitButton } from '@manage-easy/hook-forms';
import type {
	FieldValues,
	SubmitHandler,
	UseFormReturn,
} from '@manage-easy/hook-forms';

export function FormWrapper<
	TFieldValues extends FieldValues = FieldValues,
	// biome-ignore lint: reason
	TContext = any,
>({
	form,
	onSubmit,
	children,
	submitButtonText,
	onClose,
	disabled,
	hideSubmitButton = false,
}: PropsWithChildren<{
	form: UseFormReturn<TFieldValues, TContext>;
	onSubmit: SubmitHandler<TFieldValues>;
	submitButtonText?: string;
	onClose?: () => void;
	disabled?: boolean;
	hideSubmitButton?: boolean;
}>) {
	return (
		<Form
			className="flex flex-col gap-4"
			form={form}
			onSubmit={form.handleSubmit(onSubmit)}
		>
			{children}
			<div className="flex items-center justify-end gap-4 pb-[10px]">
				{onClose && (
					<Button size="l" onClick={onClose} className="min-w-[128px]">
						Отмена
					</Button>
				)}
				{!hideSubmitButton && (
					<SubmitButton className="min-w-[128px]" disabled={disabled}>
						{submitButtonText || 'Создать'}
					</SubmitButton>
				)}
			</div>
		</Form>
	);
}

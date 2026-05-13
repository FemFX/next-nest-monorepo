import { Button, ButtonButtonProps } from '@gravity-ui/uikit';
import { useFormState } from 'react-hook-form';

export type SubmitButtonProps = Omit<ButtonButtonProps, 'type'> & {
	formId?: string;
};

export function SubmitButton({ formId, ...props }: SubmitButtonProps) {
	const { isSubmitting } = useFormState();

	return (
		<Button
			size="l"
			type="submit"
			view="action"
			{...props}
			loading={isSubmitting || props.loading}
			form={formId}
		/>
	);
}

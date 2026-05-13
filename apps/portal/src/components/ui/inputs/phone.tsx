import { TextInput } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { PatternTextInput, type PatternTextInputProps } from '@manage-easy/ui';

export function PhoneInput({
	className,
	...props
}: Omit<PatternTextInputProps, 'format'>) {
	return (
		<PatternTextInput
			className={cn('w-full', className)}
			customInput={TextInput}
			name="phone"
			size="l"
			format="+7 (###) ###-##-##"
			allowEmptyFormatting
			mask="_"
			{...props}
		/>
	);
}

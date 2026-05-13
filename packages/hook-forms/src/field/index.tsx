import { useId } from 'react';

import { FormRow, type FormRowProps } from '@gravity-ui/components';

import { CircleQuestion } from '@gravity-ui/icons';
import { Icon, Popover, useMobile } from '@gravity-ui/uikit';
import { FormFieldContext } from './provider';

export type FormFieldProps = Omit<FormRowProps, 'fieldId'>;

export function FormField({
	children,
	labelHelpPopover,
	label,
	className,
	direction,
	// direction = 'column',
	required,
}: FormFieldProps) {
	const isMobile = useMobile();
	const id = useId();

	return (
		<FormFieldContext value={{ id }}>
			<FormRow
				className={className}
				direction={direction || isMobile ? 'column' : 'row'}
				fieldId={id}
				label={label}
				labelHelpPopover={
					labelHelpPopover ? (
						<Popover
							openDelay={0}
							placement={['top', 'bottom']}
							style={{
								maxWidth: 400,
								padding: '12px',
							}}
							content={labelHelpPopover}
						>
							<Icon
								aria-label="Пояснение"
								className="g-help-mark cursor-pointer! text-gray-400"
								data={CircleQuestion}
								size={14}
							/>
						</Popover>
					) : undefined
				}
				required={required}
			>
				{children}
			</FormRow>
		</FormFieldContext>
	);
}

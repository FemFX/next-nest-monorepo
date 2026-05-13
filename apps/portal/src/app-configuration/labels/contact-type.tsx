import { Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ContactType } from '@manage-easy/sdk/types';
import { contactTypeMapper } from '../mappers/contact-type';

const themeMapper: Record<ContactType, LabelProps['theme']> = {
	[ContactType.Other]: 'normal',
	[ContactType.Agent]: 'info',
	[ContactType.Client]: 'danger',
	[ContactType.Employee]: 'warning',
	[ContactType.Subcontractor]: 'success',
	[ContactType.Supplier]: 'utility',
};

export function ContactTypeLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'theme' | 'value' | 'children'> & {
	value: ContactType;
}) {
	return (
		<Label
			size="s"
			className={cn('rounded-[16px]!', className)}
			theme={themeMapper[value]}
			{...props}
		>
			{contactTypeMapper[value]}
		</Label>
	);
}

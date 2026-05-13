import { ArrowChevronDown, ArrowChevronUp } from '@gravity-ui/icons';
import { Icon, Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { PlanPaymentType, TransactionType } from '@manage-easy/sdk/types';

import { transactionTypeMapper } from '@/app-configuration/mappers/transaction-type';

export function TransactionTypeLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'children' | 'theme' | 'value' | 'icon'> & {
	value: TransactionType | PlanPaymentType;
}) {
	return (
		<Label
			className={cn('rounded-[16px]!', className)}
			theme={value === 'Outcome' ? 'danger' : 'success'}
			size="s"
			icon={
				value === 'Outcome' ? (
					<Icon data={ArrowChevronDown} size={14} />
				) : (
					<Icon data={ArrowChevronUp} size={14} />
				)
			}
			{...props}
		>
			{transactionTypeMapper[value]}
		</Label>
	);
}

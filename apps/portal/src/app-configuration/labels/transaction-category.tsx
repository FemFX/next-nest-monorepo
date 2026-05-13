import { ArrowRightArrowLeft, Gear, Sack } from '@gravity-ui/icons';
import { Icon, Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import type { TransactionKind } from '@manage-easy/sdk/types';

import { transactionKindMapper } from '@/app-configuration/mappers/transaction-kind';

export function TransactionKindLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'children' | 'theme' | 'value' | 'icon'> & {
	value: TransactionKind;
}) {
	return (
		<Label
			className={cn('rounded-[16px]!', className)}
			size="s"
			theme={
				value === 'Investment'
					? 'utility'
					: value === 'Operational'
						? 'warning'
						: 'success'
			}
			icon={
				value === 'Investment' ? (
					<Icon data={Sack} size={14} />
				) : value === 'Operational' ? (
					<Icon data={Gear} size={14} />
				) : (
					<Icon data={ArrowRightArrowLeft} size={14} />
				)
			}
			{...props}
		>
			{transactionKindMapper[value]}
		</Label>
	);
}

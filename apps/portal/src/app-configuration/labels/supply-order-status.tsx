import { Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { SupplyOrderStatus } from '@manage-easy/sdk/types';
import { supplyOrderStatusMapper } from '../mappers/supply-order-status';

const themeMapper: Record<SupplyOrderStatus, LabelProps['theme']> = {
	[SupplyOrderStatus.InProgress]: 'normal',
	[SupplyOrderStatus.InDelivery]: 'info',
	[SupplyOrderStatus.Done]: 'success',
	[SupplyOrderStatus.InProduction]: 'utility',
};

export function SupplyOrderStatusLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'theme' | 'value' | 'children'> & {
	value: SupplyOrderStatus;
}) {
	return (
		<Label
			size="s"
			className={cn('rounded-[16px]!', className)}
			theme={themeMapper[value]}
			{...props}
		>
			{supplyOrderStatusMapper[value]}
		</Label>
	);
}

import {
	CircleCheck,
	CircleDashed,
	CircleInfo,
	CirclePlay,
} from '@gravity-ui/icons';
import { Icon, IconData, Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { SupplyRequestStatus } from '@manage-easy/sdk/types';
import { supplyRequestStatusMapper } from '../mappers/supply-request-status';

const themeMapper: Record<SupplyRequestStatus, LabelProps['theme']> = {
	[SupplyRequestStatus.New]: 'danger',
	[SupplyRequestStatus.Accepted]: 'info',
	[SupplyRequestStatus.Done]: 'success',
	[SupplyRequestStatus.Duplicate]: 'unknown',
};

const iconMapper: Record<SupplyRequestStatus, IconData> = {
	[SupplyRequestStatus.New]: CircleDashed,
	[SupplyRequestStatus.Accepted]: CirclePlay,
	[SupplyRequestStatus.Done]: CircleCheck,
	[SupplyRequestStatus.Duplicate]: CircleInfo,
};

export function SupplyRequestStatusLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'theme' | 'value' | 'children'> & {
	value: SupplyRequestStatus;
}) {
	return (
		<Label
			size="s"
			className={cn('rounded-[16px]!', className)}
			theme={themeMapper[value]}
			icon={<Icon size={16} data={iconMapper[value]} />}
			{...props}
		>
			{supplyRequestStatusMapper[value]}
		</Label>
	);
}

import type { ReactNode } from 'react';

import { CircleArrowDown, CircleArrowUp } from '@gravity-ui/icons';
import { ActionTooltip, Icon, Text } from '@gravity-ui/uikit';

export function DiffCol({
	base,
	current,
	children,
	titleTooltip,
	tooltipDescription,
}: {
	base: number;
	current: number;
	children: ReactNode;
	titleTooltip?: string;
	tooltipDescription?: ReactNode;
}) {
	if (base > current) {
		return (
			<ActionTooltip
				title={titleTooltip || `На ${(base - current).toFixed(2)} меньше`}
				description={tooltipDescription}
				openDelay={0}
			>
				<div className="flex items-center gap-[4px]">
					<Icon data={CircleArrowDown} className="text-[#2D8B5D]!" />
					<Text variant="body-1" className="font-medium! text-[#2D8B5D]">
						{children}
					</Text>
				</div>
			</ActionTooltip>
		);
	}

	if (base < current) {
		return (
			<ActionTooltip
				title={titleTooltip || `На ${(current - base).toFixed(2)} больше`}
				description={tooltipDescription}
				openDelay={0}
			>
				<div className="flex items-center gap-[4px]">
					<Icon data={CircleArrowUp} className="text-[#BD0935]!" />
					<Text variant="body-1" className="font-medium! text-[#BD0935]">
						{children}
					</Text>
				</div>
			</ActionTooltip>
		);
	}

	return (
		<Text className="font-medium!" variant="body-1">
			{children}
		</Text>
	);
}

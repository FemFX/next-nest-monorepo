'use client';
import { CircleQuestion } from '@gravity-ui/icons';
import { Icon, Popover } from '@gravity-ui/uikit';
import { ReactNode } from 'react';

export function HelpMark({ children }: { children: ReactNode }) {
	return (
		<Popover className="max-w-[600px] p-3" content={children}>
			<Icon
				className="g-help-mark cursor-pointer! text-gray-400"
				data={CircleQuestion}
			/>
		</Popover>
	);
}

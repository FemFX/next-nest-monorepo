'use client';

import { Button, ButtonButtonProps, Icon, IconData } from '@gravity-ui/uikit';
import { forwardRef } from 'react';

export const ToolButton = forwardRef<
	HTMLButtonElement,
	{ icon: IconData } & ButtonButtonProps
>(({ icon, ...props }, ref) => {
	return (
		<Button
			ref={ref}
			className="overflow-hidden! rounded-[8px] bg-white!"
			size="l"
			view="outlined"
			{...props}
		>
			<Icon data={icon} />
		</Button>
	);
});

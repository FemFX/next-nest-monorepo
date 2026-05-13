'use client';

import type { PropsWithChildren } from 'react';

import { ClientOnly } from '@manage-easy/ui';
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

export function NavigationProgressAdapter({
	children,
}: Readonly<PropsWithChildren>) {
	return (
		<>
			{children}
			<ClientOnly>
				<ProgressBar
					height="4px"
					color="#4e79eb"
					options={{ showSpinner: false }}
					shallowRouting
				/>
			</ClientOnly>
		</>
	);
}

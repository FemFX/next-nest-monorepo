import type { PropsWithChildren } from 'react';

import {
	HeaderNavBar,
	type HeaderNavBarProps,
} from '@/components/layout/nav-bar/header';

export function Layout({
	children,
	navBar,
}: PropsWithChildren<{
	navBar: HeaderNavBarProps;
}>) {
	return (
		<>
			{navBar ? <HeaderNavBar {...navBar} /> : null}
			{children}
		</>
	);
}

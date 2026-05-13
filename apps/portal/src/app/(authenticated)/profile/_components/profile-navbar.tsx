'use client';

import type { NavBarProps } from '@/components/layout/nav-bar';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { ProfileTab, getProfileTabsInfo } from './tabs';

export function ProfileNavBar({
	top,
	pathname,
	selectedTab,
}: {
	top?: NavBarProps['top'];
	pathname?: string;
	selectedTab?: ProfileTab;
}) {
	const { basePath, tabs } = getProfileTabsInfo();

	return (
		<HeaderNavBar
			title="Мой профиль"
			top={top}
			tabs={{
				active: selectedTab ? `${basePath}/${selectedTab}` : (pathname ?? ''),
				items: [{ pathname: basePath, title: 'Обзор' }, ...tabs],
			}}
		/>
	);
}

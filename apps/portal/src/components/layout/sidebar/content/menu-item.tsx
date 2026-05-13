'use client';

import {
	Show,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
} from '@manage-easy/ui';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PropsWithChildren, ReactNode } from 'react';

export function LayoutSidebarContentMenuItem({
	href,
	icon,
	title,
	children,
	count,
}: PropsWithChildren<{
	href: string;
	title: string;
	icon: ReactNode;
	count?: number;
}>) {
	const pathname = usePathname();
	const isActive = pathname === href;

	return (
		<SidebarMenuItem>
			<SidebarMenuButton asChild isActive={isActive}>
				<Link href={href}>
					{icon}
					{title}
				</Link>
			</SidebarMenuButton>
			{children}
			<Show when={count}>
				<SidebarMenuBadge>{count}</SidebarMenuBadge>
			</Show>
		</SidebarMenuItem>
	);
}

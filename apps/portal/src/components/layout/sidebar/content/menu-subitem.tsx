'use client';
import { Tooltip } from '@gravity-ui/uikit';
import {
	Show,
	SidebarMenuBadge,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
} from '@manage-easy/ui';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

export function LayoutSidebarContentMenuSubItem({
	href,
	title,
	disabled,
	icon,
	count,
}: {
	href: string;
	title: string;
	icon?: ReactNode;
	disabled?: boolean;
	count?: number;
}) {
	const pathname = usePathname();

	return (
		<SidebarMenuSubItem className="flex items-center">
			{disabled ? (
				<Tooltip content="В разработке" openDelay={250} placement="right-end">
					<SidebarMenuSubButton asChild isActive={pathname.startsWith(href)}>
						<div className="text-(--g-color-text-hint)!">
							{icon ? (
								<>
									{icon}
									<span>{title}</span>
								</>
							) : (
								title
							)}
						</div>
					</SidebarMenuSubButton>
				</Tooltip>
			) : (
				<SidebarMenuSubButton asChild isActive={pathname.startsWith(href)}>
					<Link href={href}>
						{icon ? (
							<>
								{icon}
								<span>{title}</span>
							</>
						) : (
							title
						)}
					</Link>
				</SidebarMenuSubButton>
			)}
			<Show when={count}>
				<SidebarMenuBadge>{count}</SidebarMenuBadge>
			</Show>
		</SidebarMenuSubItem>
	);
}

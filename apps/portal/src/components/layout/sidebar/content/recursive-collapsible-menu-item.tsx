'use client';

import { ChevronRight } from '@gravity-ui/icons';
import { cn } from '@manage-easy/cn';
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
	Show,
	SidebarGroupLabel,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
} from '@manage-easy/ui';
import { usePathname } from 'next/navigation';
import { ReactNode, useState } from 'react';
import { LayoutSidebarContentMenuSubItem } from './menu-subitem';

type MenuItem = {
	type?: 'link';
	title: string;
	href: string;
	icon?: ReactNode;
	disabled?: boolean;
	count?: number;
};

type LabelItem = {
	type: 'label';
	title: string;
	count?: number;
};

type CollapsibleItem = {
	type: 'collapsible';
	title: string;
	href: string;
	icon?: ReactNode;
	subItems: MenuItemType[];
};

type MenuItemType = MenuItem | LabelItem | CollapsibleItem;

export function RecursiveLayoutSidebarContentCollapsibleMenuItem({
	href = '#',
	icon,
	title,
	subItems,
	level = 0,
	count,
}: {
	href?: string;
	title: string;
	icon?: ReactNode;
	subItems: MenuItemType[];
	level?: number;
	count?: number;
}) {
	const pathname = usePathname();
	const isActive = href ? pathname.startsWith(href) : false;
	const hasSubItems = subItems.length > 0;
	const [isOpen, setIsOpen] = useState(isActive);

	const handleChevronClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		e.preventDefault();
		setIsOpen(!isOpen);
	};

	return (
		<Collapsible open={isOpen} onOpenChange={setIsOpen}>
			<SidebarMenuItem>
				<CollapsibleTrigger asChild>
					<SidebarMenuButton
						isActive={isActive}
						className="w-full justify-between"
					>
						<div className="cursor-pointer! flex items-center gap-2">
							{icon}
							<span>{title}</span>
						</div>
						<div className="flex items-center gap-1.5">
							<Show when={count}>
								<SidebarMenuBadge
									className={cn('relative!', {
										'text-[#5A78CA]!': isActive,
									})}
								>
									{count}
								</SidebarMenuBadge>
							</Show>

							{hasSubItems && (
								<button
									type="button"
									className="cursor-pointer! flex-shrink-0 focus:outline-none"
									onClick={handleChevronClick}
								>
									<ChevronRight
										className={`transition-transform duration-200 ${
											isOpen ? 'rotate-90' : ''
										} ${isActive ? 'text-[#5A78CA]!' : ''}`}
									/>
								</button>
							)}
						</div>
					</SidebarMenuButton>
				</CollapsibleTrigger>

				{hasSubItems && (
					<CollapsibleContent>
						<SidebarMenuSub className="mr-0! pr-0!">
							{/* <SidebarMenuSub> */}
							{subItems.map((item, i) => {
								if (item.type === 'label') {
									return (
										<SidebarGroupLabel key={i}>{item.title}</SidebarGroupLabel>
									);
								}
								if (item.type === 'collapsible') {
									return (
										<RecursiveLayoutSidebarContentCollapsibleMenuItem
											key={i}
											href={item.href}
											title={item.title}
											icon={item.icon}
											subItems={item.subItems}
											level={level + 1}
										/>
									);
								}
								return (
									<LayoutSidebarContentMenuSubItem
										key={i}
										href={item.href}
										title={item.title}
										icon={item.icon}
										disabled={item.disabled}
										count={item.count}
									/>
								);
							})}
						</SidebarMenuSub>
					</CollapsibleContent>
				)}
			</SidebarMenuItem>
		</Collapsible>
	);
}

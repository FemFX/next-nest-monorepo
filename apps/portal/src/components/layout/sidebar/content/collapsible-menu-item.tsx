'use client';

import { LayoutSidebarContentMenuSubItem } from '@/components/layout/sidebar/content/menu-subitem';
import { ChevronRight } from '@gravity-ui/icons';
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
	SidebarGroupLabel,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
} from '@manage-easy/ui';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

export function LayoutSidebarContentCollapsibleMenuItem({
	href,
	icon,
	title,
	subItems,
}: {
	href?: string;
	title: string;
	icon: ReactNode;
	subItems: (
		| {
				type?: 'link';
				title: string;
				href: string;
				icon?: ReactNode;
				disabled?: boolean;
				count?: number;
		  }
		| { type: 'label'; title: string; count?: number }
	)[];
}) {
	const pathname = usePathname();

	return (
		<Collapsible
			defaultOpen={href ? pathname.startsWith(href) : false}
			className="group/collapsible"
		>
			<SidebarMenuItem>
				<CollapsibleTrigger asChild>
					<SidebarMenuButton
						isActive={href ? pathname.startsWith(href) : false}
					>
						{icon}
						<span>{title}</span>
						<ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
					</SidebarMenuButton>
				</CollapsibleTrigger>
				<CollapsibleContent>
					<SidebarMenuSub>
						{subItems.map((item, i) =>
							item.type === 'label' ? (
								<SidebarGroupLabel key={i}>{item.title}</SidebarGroupLabel>
							) : (
								<LayoutSidebarContentMenuSubItem
									key={i}
									href={item.href}
									title={item.title}
									icon={item.icon}
									disabled={item.disabled}
									count={item.count}
								/>
							),
						)}
					</SidebarMenuSub>
				</CollapsibleContent>
			</SidebarMenuItem>
		</Collapsible>
	);
}

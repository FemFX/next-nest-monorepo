'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { SidebarMenuButton, SidebarMenuItem } from '@manage-easy/ui';
import { SearchIcon } from 'lucide-react';

const GlobalSearch = dynamicComponent(() =>
	import('@/app-configuration/modals/global-search').then(
		(e) => e.GlobalSearch,
	),
);

export function LayoutSidebarSearchMenuItem() {
	return (
		<SidebarMenuItem>
			<SidebarMenuButton onClick={() => NiceModal.show(GlobalSearch)}>
				<SearchIcon size={18} />
				Поиск
			</SidebarMenuButton>
		</SidebarMenuItem>
	);
}

import { Sidebar, SidebarRail, SidebarSeparator } from '@manage-easy/ui';
import { LayoutSidebarContent } from './content';
import { LayoutSidebarFooter } from './footer';
import { LayoutSidebarHeader } from './header';

export function LayoutSidebar() {
	return (
		<Sidebar collapsible="icon">
			<LayoutSidebarHeader />
			<SidebarSeparator />
			<LayoutSidebarContent />
			<LayoutSidebarFooter />
			<SidebarRail />
		</Sidebar>
	);
}

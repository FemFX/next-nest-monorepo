import { SidebarFooter, SidebarMenu, SidebarMenuItem } from '@manage-easy/ui';
import { FooterNotificationButton } from './footer-notification-button';
import { NavUser } from './nav-user';

export function LayoutSidebarFooter() {
	return (
		<SidebarFooter>
			<SidebarMenu>
				<SidebarMenuItem>
					<FooterNotificationButton />
				</SidebarMenuItem>
				<NavUser />
			</SidebarMenu>
		</SidebarFooter>
	);
}

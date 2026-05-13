import { settingsService } from '@manage-easy/sdk/axios';
import { ConfigurationKey } from '@manage-easy/sdk/types';
import {
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from '@manage-easy/ui';
import { HouseIcon } from 'lucide-react';
import Link from 'next/link';
import { Title } from './title';

export async function LayoutSidebarHeader() {
	const { data } = await settingsService.getSetting(
		ConfigurationKey.PortalTitle,
	);
	return (
		<SidebarHeader>
			<SidebarMenu>
				<SidebarMenuItem>
					<SidebarMenuButton size="lg" asChild>
						<Link href="/">
							<div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-[#333] text-sidebar-primary-foreground">
								<HouseIcon className="size-4" />
							</div>
							<div className="flex flex-col gap-1 leading-none">
								<Title initialData={data} />
								<span className="font-[#878787] text-[0.75em]">
									{/*Управляй Легко v{packageJson.version}*/}
									Управляй Легко Alpha
								</span>
							</div>
						</Link>
					</SidebarMenuButton>
				</SidebarMenuItem>
			</SidebarMenu>
		</SidebarHeader>
	);
}

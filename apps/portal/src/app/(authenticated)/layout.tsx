import type { PropsWithChildren, ReactNode } from 'react';

import { Header } from '@/components/layout/header';
import { LayoutRightPanel } from '@/components/layout/right-panel';
import { LayoutSidebar } from '@/components/layout/sidebar';
import { settingsService } from '@manage-easy/sdk/axios';
import { ConfigurationKey } from '@manage-easy/sdk/types';
import { SidebarProvider } from '@manage-easy/ui';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { PusherBeamsSetup } from '../pusher';

export async function generateMetadata(): Promise<Metadata> {
	const { data } = await settingsService.getSetting(
		ConfigurationKey.PortalTitle,
	);

	return {
		title: {
			default: data.value,
			template: `%s | ${data.value}`,
		},
	};
}

export default async function AuthenticatedLayout({
	children,
	breadcrumbs,
	modal,
}: Readonly<PropsWithChildren<{ breadcrumbs: ReactNode; modal: ReactNode }>>) {
	const cookieStore = await cookies();
	const sidebarOpen = cookieStore.get('layout_sidebar')?.value !== 'false';

	return (
		<SidebarProvider defaultOpen={sidebarOpen}>
			<LayoutSidebar />
			<div className="flex h-screen w-full overflow-hidden bg-[url(/images/backgrounds/mountains.webp)] bg-cover bg-fixed bg-no-repeat backdrop-blur-lg">
				{/* <div className="flex h-screen w-full flex-col overflow-hidden px-[8px] sm:px-[16px] md:px-[32px]"> */}
				<div className="flex h-screen w-full flex-col overflow-hidden px-0 sm:px-[16px] md:px-[32px]">
					<Header breadcrumbsComponent={breadcrumbs} />
					<main className="flex h-full flex-col gap-[24px] overflow-hidden pb-[24px] pt-[20px]">
						{children}
					</main>
					{modal}
				</div>
				<LayoutRightPanel />
				<PusherBeamsSetup />
			</div>
		</SidebarProvider>
	);
}

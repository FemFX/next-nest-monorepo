import { PropsWithChildren, Suspense } from 'react';

import type { Platform } from '@gravity-ui/uikit';
import { getRootClassName } from '@gravity-ui/uikit/server';
import { MarkdownProvider } from '@manage-easy/markdown-editor/provider';
import { sessionsService } from '@manage-easy/sdk/axios';
import { UIProvider } from '@manage-easy/ui/provider';
import { parseUserAgent } from '@manage-easy/user-agent';
import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

import { TailwindIndicator } from '@/components/(dev)/tailwind-indicator';
import { NiceModalProvider } from '@/components/providers/nice-modal.provider';
import { QueryProvider } from '@/components/providers/query.provider';
import { SessionProvider } from '@/components/providers/session.provider';
import { UserAgentProvider } from '@/components/providers/user-agent.provider';
import { Toaster } from '@/components/ui/toaster';
import { AbilityProvider } from '@/lib/casl/components/ability.provider';
import '@/styles/globals.css';
import { PresenceProvider } from '@/components/presence.context';
import { NavigationProgressAdapter } from '@/components/providers/navigation-progress-adapter';
import { UsersProvider } from '@/components/users-context';
import { VKProvider } from '@/components/vk-provider';
import { FancyboxProvider } from './(authenticated)/storage/_v2/inner/fancybox-provider';

export const metadata: Metadata = {
	title: 'ManageEasy.ERP — ERP для малоэтажного строительства',
	description:
		'ERP-система для управления и автоматизации процессов в малоэтажном строительстве. Контроль затрат, планирование ресурсов и управление проектами в одном решении.',
	icons: [
		{ rel: 'apple-touch-icon', sizes: '180x180', url: '/apple-touch-icon.png' },
		{
			rel: 'icon',
			type: 'image/png',
			sizes: '192x192',
			url: '/android-chrome-192x192.png',
		},
		{
			rel: 'icon',
			type: 'image/png',
			sizes: '512x512',
			url: '/android-chrome-512x512.png',
		},
		{
			rel: 'icon',
			type: 'image/png',
			sizes: '32x32',
			url: '/favicon-32x32.png',
		},
		{
			rel: 'icon',
			type: 'image/png',
			sizes: '16x16',
			url: '/favicon-16x16.png',
		},
		{ rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#5bbad5' },
		{ rel: 'manifest', url: '/manifest.json' },
	],
};

export const viewport: Viewport = {
	width: 'device-width, shrink-to-fit=no',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
	themeColor: '#000000',
	viewportFit: 'cover',
};

const getSession = async () => {
	const hd = await headers();
	const ua = await parseUserAgent(
		hd.get('user-agent'),
		Object.fromEntries(hd.entries()),
		(hd.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0],
	);
	const session = await sessionsService
		.getCurrentSession()
		.then((e) => e.data)
		.catch(() => null);
	return { session, ua };
};

export default async function RootLayout({
	children,
}: Readonly<PropsWithChildren>) {
	const { session, ua } = await getSession();

	return (
		<html className="vkui scroll-smooth" lang="ru">
			{/*{process.env.NODE_ENV !== 'development' && (*/}
			{/*	<head>*/}
			{/*		<script*/}
			{/*			src="https://unpkg.com/react-scan/dist/auto.global.js"*/}
			{/*			async*/}
			{/*		/>*/}
			{/*	</head>*/}
			{/*)}*/}
			<body
				id="root"
				className={`vkui__root pointer-events-auto! min-h-screen antialiased ${getRootClassName({ theme: 'light' })}`}
			>
				<PresenceProvider>
					<VKProvider userAgent={ua.ua}>
						<NavigationProgressAdapter>
							<NuqsAdapter>
								<QueryProvider>
									<SessionProvider session={session}>
										<AbilityProvider user={session?.user ? session.user : null}>
											<UserAgentProvider userAgent={ua}>
												<MarkdownProvider>
													<UIProvider
														isMobile={ua.device.type === 'mobile'}
														platform={ua.platform as Platform}
													>
														<NiceModalProvider>
															<FancyboxProvider>
																<UsersProvider>{children}</UsersProvider>
															</FancyboxProvider>
														</NiceModalProvider>
														<Suspense>
															<Toaster />
															<TailwindIndicator />
														</Suspense>
													</UIProvider>
												</MarkdownProvider>
											</UserAgentProvider>
										</AbilityProvider>
									</SessionProvider>
								</QueryProvider>
							</NuqsAdapter>
						</NavigationProgressAdapter>
					</VKProvider>
				</PresenceProvider>
			</body>
		</html>
	);
}

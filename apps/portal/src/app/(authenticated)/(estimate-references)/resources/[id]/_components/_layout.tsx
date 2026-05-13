'use client';

import type { PropsWithChildren } from 'react';

import { useGetResource } from '@manage-easy/sdk/hooks/resources';
import { usePathname } from 'next/navigation';

import { Layout } from '@/components/layout';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Tooltip } from '@gravity-ui/uikit';

export function ResourceLayout({
	children,
	resourceId,
	navBar,
	selectedTab,
}: PropsWithChildren<{
	resourceId: number;
	navBar?: NavBarProps;
	selectedTab?: TaskTab;
}>) {
	const selectedId = usePathname();

	const { data: title } = useGetResource(resourceId, {
		query: {
			select: (data) => data.title,
		},
	});

	const basePath = routes.resource(resourceId);

	const availableTabs = Object.keys(tabMapper).map((tab) => ({
		pathname: `${basePath}/${tab}`,
		title: tabMapper[tab as Exclude<TaskTab, ''>],
	}));

	return (
		<Layout
			navBar={{
				...navBar,
				title: (
					<div className="flex items-center gap-4">
						<Tooltip content="Назад к ресурсам" openDelay={0}>
							<LinkButton href={routes.resources}>
								<Icon data={ArrowLeft} />
							</LinkButton>
						</Tooltip>
						{title ?? 'Загрузка...'}
					</div>
				),
				top: {
					...navBar?.top,
				},
				tabs: {
					active: selectedTab ? `${basePath}/${selectedTab}` : selectedId,
					items: [
						{
							pathname: basePath,
							title: 'Обзор',
						},
						...availableTabs,
					],
				},
			}}
		>
			{children}
		</Layout>
	);
}

type TaskTab = '' | 'suppliers';

const tabMapper: Record<Exclude<TaskTab, ''>, string> = {
	suppliers: 'Поставщики',
};

'use client';

import type { PropsWithChildren } from 'react';

import { useGetWork } from '@manage-easy/sdk/hooks/works';
import { usePathname } from 'next/navigation';

import { Layout } from '@/components/layout';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Tooltip } from '@gravity-ui/uikit';

export function WorkLayout({
	children,
	workId,
	navBar,
	selectedTab,
}: PropsWithChildren<{
	workId: number;
	navBar?: NavBarProps;
	selectedTab?: TaskTab;
}>) {
	const selectedId = usePathname();

	const { data: title } = useGetWork(workId, {
		query: {
			select: (data) => data.title,
		},
	});

	const basePath = routes.work(workId);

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
						<Tooltip content="Назад к работам" openDelay={0}>
							<LinkButton href={routes.works}>
								<Icon data={ArrowLeft} />
							</LinkButton>
						</Tooltip>
						{title ?? 'Загрузка...'}
					</div>
				),
				top: { ...navBar?.top },
				tabs: {
					active: selectedTab ? `${basePath}/${selectedTab}` : selectedId,
					items: [{ pathname: basePath, title: 'Обзор' }, ...availableTabs],
				},
			}}
		>
			{children}
		</Layout>
	);
}

type TaskTab = '' | 'subcontractors' | 'resources' | 'checklists';

const tabMapper: Record<Exclude<TaskTab, ''>, string> = {
	subcontractors: 'Субподрядчики',
	resources: 'Ресурсы',
	checklists: 'Чек-лист',
};

'use client';

import type { PropsWithChildren } from 'react';

import { useGetStage } from '@manage-easy/sdk/hooks/stages';
import { usePathname } from 'next/navigation';

import { Layout } from '@/components/layout';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Tooltip } from '@gravity-ui/uikit';

export function StageLayout({
	children,
	stageId,
	navBar,
	selectedTab,
}: PropsWithChildren<{
	stageId: number;
	navBar?: NavBarProps;
	selectedTab?: TaskTab;
}>) {
	const selectedId = usePathname();

	const { data: title } = useGetStage(stageId, {
		query: {
			select: (data) => data.title,
		},
	});

	const basePath = routes.stage(stageId);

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
						<Tooltip content="Назад к этапам" openDelay={0}>
							<LinkButton href={routes.stages}>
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
					items: [{ pathname: basePath, title: 'Обзор' }, ...availableTabs],
				},
			}}
		>
			{children}
		</Layout>
	);
}

type TaskTab = '' | 'works' | 'checklists';

const tabMapper: Record<Exclude<TaskTab, ''>, string> = {
	works: 'Работы',
	checklists: 'Чек-лист',
};

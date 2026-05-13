'use client';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { useUser } from '@/components/providers/session.provider';
import { DropdownMenu, useMobile } from '@gravity-ui/uikit';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { ProjectStatusSwitcher } from './status-switcher';
import { ProjectTab, getProjectTabsInfo } from './tabs';

export function ProjectNavBar({
	top,
	bottom,
	pathname,
	selectedTab,
	projectId,
}: {
	top?: NavBarProps['top'];
	bottom?: NavBarProps['bottom'];
	pathname: string;
	selectedTab?: ProjectTab;
	projectId: number;
}) {
	const user = useUser();

	const { data } = useGetProject(projectId, {
		query: {
			select: (data) => ({
				status: data.status,
				title: data.title,
			}),
		},
	});

	const { basePath, tabs } = getProjectTabsInfo(projectId, user, data?.status);
	const isMobile = useMobile();
	const RightContent = top?.right ? (
		isMobile ? (
			<DropdownMenu>
				<DropdownMenu.Item className="list-none!">
					{top.right}
				</DropdownMenu.Item>
			</DropdownMenu>
		) : (
			top.right
		)
	) : null;
	return (
		<HeaderNavBar
			title={data?.title ?? 'Загрузка...'}
			top={{
				...top,
				left: (
					<>
						{data?.status && (
							<ProjectStatusSwitcher
								projectId={projectId}
								value={data.status}
							/>
						)}
						{top?.left}
					</>
				),
				right: RightContent,
			}}
			bottom={bottom}
			tabs={{
				active: selectedTab ? `${basePath}/${selectedTab}` : (pathname ?? ''),
				items: [
					{
						pathname: basePath,
						title: 'Обзор',
					},
					...tabs,
				],
			}}
		/>
	);
}

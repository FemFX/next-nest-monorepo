'use client';

import { ArchitecturalProjectStatusLabel } from '@/app-configuration/labels/architectural-project-status';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { useUser } from '@/components/providers/session.provider';
import { DropdownMenu, useMobile } from '@gravity-ui/uikit';
import { useGetArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';
import { ArchitecturalProjectStatusSwitcher } from './status-switcher';
import {
	ArchitecturalProjectTab,
	getArchitecturalProjectTabsInfo,
} from './tabs';

export function ArchitecturalProjectNavBar({
	top,
	pathname,
	selectedTab,
	architecturalProjectId,
}: {
	top?: NavBarProps['top'];
	pathname: string;
	selectedTab?: ArchitecturalProjectTab;
	architecturalProjectId: number;
}) {
	const { basePath, tabs } = getArchitecturalProjectTabsInfo(
		architecturalProjectId,
	);

	const user = useUser();
	const { data } = useGetArchitecturalProject(architecturalProjectId, {
		query: {
			select: (data) => ({
				title: data.title,
				status: data.status,
			}),
		},
	});

	const canEditStatus = user.isAdmin || user.role === 'Director';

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
						{data?.status && canEditStatus && (
							<ArchitecturalProjectStatusSwitcher
								projectId={architecturalProjectId}
								value={data.status}
							/>
						)}
						{data?.status && !canEditStatus && (
							<ArchitecturalProjectStatusLabel value={data.status} />
						)}
						{top?.left}
					</>
				),
				right: RightContent,
			}}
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

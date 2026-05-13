'use client';

import { useEffect, useState } from 'react';

import {
	ChevronsCollapseUpRight,
	ChevronsExpandUpRight,
} from '@gravity-ui/icons';
import { Button, Icon, Label, Tooltip, useMobile } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import { type ProjectEntity, ProjectStatus } from '@manage-easy/sdk/types';
import { ScrollArea, ScrollBar } from '@manage-easy/ui';
import { SingleWidget } from '@manage-easy/ui';
import { useFullscreen } from '@mantine/hooks';

import { ProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-collection-wrapper';
import dynamic from 'next/dynamic';

const ProjectGanttView = dynamic(
	() =>
		import('@/components/gantt-project-view').then((e) => e.ProjectGanttView),
	{ ssr: false },
);

function ProjectLabel({
	isActive,
	title,
	onClick,
}: {
	isActive?: boolean;
	title: string;
	onClick: () => void;
}) {
	return (
		<Label
			size="m"
			className={cn('text-black/70!', {
				'bg-black/15!': isActive,
				'cursor-pointer bg-black/5! hover:bg-black/15!': !isActive,
			})}
			onClick={onClick}
		>
			{title}
		</Label>
	);
}

function ProjectTabs({
	projects,
	activeId,
	setProjectId,
}: {
	projects: Pick<ProjectEntity, 'id' | 'title'>[];
	activeId?: number;
	setProjectId: (id: number) => void;
}) {
	return (
		<div className="w-full border-b border-black/10 px-[20px] pt-[8px]">
			<ScrollArea className="w-full">
				<div className="flex items-center gap-[12px] pb-[8px]">
					{projects.map((project) => (
						<ProjectLabel
							key={project.id}
							isActive={project.id === activeId}
							title={project.title}
							onClick={() => setProjectId(project.id)}
						/>
					))}
				</div>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>
		</div>
	);
}

export function ProjectsPipelineWidget() {
	const { ref, toggle, fullscreen } = useFullscreen();

	const isMobile = useMobile();

	const { data } = useGetProjects(
		{ status: ProjectStatus.InProgress },
		{
			query: {
				select: (data) =>
					data.map((e) => ({
						id: e.id,
						title: e.title,
					})),
			},
		},
	);

	const [projectId, setProjectId] = useState<number | undefined>(data?.[0]?.id);
	useEffect(() => {
		if (!projectId) {
			setProjectId(data?.[0]?.id);
		}
	}, [data, projectId]);

	return (
		<div ref={ref} className="h-[395px]! md:h-[445px]!">
			<SingleWidget
				title="График строительства"
				actions={
					<Tooltip
						content={fullscreen ? 'Свернуть' : 'Развернуть'}
						openDelay={0}
					>
						<Button size="s" view="outlined" onClick={toggle}>
							<Icon
								size={12}
								data={
									fullscreen ? ChevronsCollapseUpRight : ChevronsExpandUpRight
								}
							/>
						</Button>
					</Tooltip>
				}
			>
				<ProjectsCollectionWrapper
					borderNone
					illustrationHeight={isMobile ? 150 : 200}
					illustrationWidth={isMobile ? 200 : undefined}
					description="У вас нет проектов в статусе строительства"
					isEmpty={data?.length === 0}
				>
					<ProjectTabs
						projects={data ?? []}
						activeId={projectId}
						setProjectId={setProjectId}
					/>
					{projectId && (
						<ProjectGanttView short zoom="Месяц" projectId={projectId} />
					)}
				</ProjectsCollectionWrapper>
			</SingleWidget>
		</div>
	);
}

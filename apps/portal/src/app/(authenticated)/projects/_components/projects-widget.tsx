'use client';

import { Clock } from '@gravity-ui/icons';
import { Icon, Text } from '@gravity-ui/uikit';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import {
	ArchitecturalProjectEntity,
	type ProjectEntity,
	ProjectStatus,
} from '@manage-easy/sdk/types';
import { TabsWidget } from '@manage-easy/ui';
import Link from 'next/link';
import { Virtuoso } from 'react-virtuoso';

import { ProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-collection-wrapper';
import { PriorityLabel } from '@/app-configuration/labels/priority';

import dayjs from '@/lib/dayjs';

export function ProjectsWidget() {
	const { data: activeProjects } = useGetProjects({
		status: ProjectStatus.InProgress,
	});
	const { data: pausedProjects } = useGetProjects({
		status: ProjectStatus.OnHold,
	});
	const activeArchitecturalProjects: ArchitecturalProjectEntity[] = [];
	const pausedArchitecturalProjects: ArchitecturalProjectEntity[] = [];
	// const { data: activeArchitecturalProjects } = useGetArchitecturalProjects({
	// 	status: ArchitecturalProjectStatus.InProgress,
	// });
	// const { data: pausedArchitecturalProjects } = useGetArchitecturalProjects({
	// 	status: ArchitecturalProjectStatus.OnHold,
	// });

	const active = [
		...(activeProjects ?? []),
		...(activeArchitecturalProjects ?? []),
	].sort((a, b) => {
		const dateA = a.deadline ? new Date(a.deadline).getTime() : 0;
		const dateB = b.deadline ? new Date(b.deadline).getTime() : 0;
		return dateA - dateB;
	});

	const paused = [
		...(pausedProjects ?? []),
		...(pausedArchitecturalProjects ?? []),
	].sort((a, b) => {
		const dateA = a.deadline ? new Date(a.deadline).getTime() : 0;
		const dateB = b.deadline ? new Date(b.deadline).getTime() : 0;
		return dateA - dateB;
	});

	return (
		<TabsWidget
			tabs={[
				{
					id: 'active',
					label: 'Строятся',
					counter: active?.length ?? 0,
					children: <ActiveProjectsTab data={active ?? []} />,
				},
				{
					id: 'paused',
					label: 'На паузе',
					counter: paused?.length ?? 0,
					children: <PausedProjectsTab data={paused ?? []} />,
				},
			]}
		/>
	);
}

function ActiveProjectsTab({
	data,
}: { data: (ProjectEntity | ArchitecturalProjectEntity)[] }) {
	return (
		<ProjectsCollectionWrapper
			borderNone
			illustrationHeight={150}
			className="!h-[350px] md:!h-[400px]"
			description="Нет проектов в процессе строительства"
			isEmpty={data.length === 0}
		>
			<Virtuoso
				className="!h-[350px] md:!h-[400px]"
				data={data}
				itemContent={(_, project) => (
					<ProjectWidgetCard key={project.id} active project={project} />
				)}
			/>
		</ProjectsCollectionWrapper>
	);
}

function PausedProjectsTab({
	data,
}: { data: (ProjectEntity | ArchitecturalProjectEntity)[] }) {
	return (
		<ProjectsCollectionWrapper
			borderNone
			illustrationHeight={150}
			className="!h-[350px] md:!h-[400px]"
			description="Нет приостановленных проектов"
			isEmpty={data.length === 0}
		>
			<Virtuoso
				className="!h-[350px] md:!h-[400px]"
				data={data}
				itemContent={(_, project) => (
					<ProjectWidgetCard key={project.id} project={project} />
				)}
			/>
		</ProjectsCollectionWrapper>
	);
}

function ProjectWidgetCard({
	project,
}: {
	active?: boolean;
	project: ProjectEntity | ArchitecturalProjectEntity;
}) {
	// TODO
	const isConstruction = 'architecturalProjectId' in project;
	return (
		<Link
			href={`/projects/${isConstruction ? 'construction' : 'architectural'}/${project.id}`}
			prefetch={false}
		>
			<div className="w-full border-b border-black/10 px-[20px] py-[16px] hover:bg-black/10">
				<div className="mb-[6px] flex items-center justify-between">
					<Text variant="subheader-2">
						{project.title}({isConstruction ? 'Строительный' : 'Архитектурный'})
					</Text>
					<PriorityLabel size="s" value={project.priority} />
				</div>
				<div className="mb-[16px]">
					{isConstruction && (
						<Text className="!text-black/70" variant="body-2">
							{(project as ProjectEntity).address}
						</Text>
					)}
				</div>
				<div className="flex items-center justify-between gap-[16px]">
					<div className="flex items-center gap-[4px]">
						<Icon className="!text-black/50" data={Clock} />
						<Text className="!text-black/70" variant="body-2">
							{dayjs(project.deadline).format('DD.MM.YYYY')}
						</Text>
					</div>
					{/* <div className="flex items-center gap-[8px]">
				 
						{project.material ? (
							<MaterialLabel size="s" value={project.material} />
						) : null}
					</div> */}
				</div>
				{/*{!active && (*/}
				{/*  <div className="mt-[8px]">*/}
				{/*    <Text className="!text-[#E9033A]" variant="body-short">*/}
				{/*      {project.rejectReason}*/}
				{/*    </Text>*/}
				{/*  </div>*/}
				{/*)}*/}
			</div>
		</Link>
	);
}

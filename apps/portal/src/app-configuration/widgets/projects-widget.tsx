'use client';

import { Clock } from '@gravity-ui/icons';
import { Icon, Text } from '@gravity-ui/uikit';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import { type ProjectEntity, ProjectStatus } from '@manage-easy/sdk/types';
import { TabsWidget } from '@manage-easy/ui';
import Link from 'next/link';
import { Virtuoso } from 'react-virtuoso';

import { ProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-collection-wrapper';
import { PriorityLabel } from '@/app-configuration/labels/priority';
import { routes } from '@/lib/routes';
import { formatDateDefault } from '@manage-easy/utils';

export function ProjectsWidget() {
	const { data: activeProjects } = useGetProjects(
		{ status: ProjectStatus.InProgress },
		{
			query: {
				select: (data) =>
					data.map((e) => ({
						id: e.id,
						title: e.title,
						priority: e.priority,
						address: e.address,
						deadline: e.deadline,
					})),
			},
		},
	);
	const { data: preparedProjects } = useGetProjects(
		{ status: ProjectStatus.Draft },
		{
			query: {
				select: (data) =>
					data.map((e) => ({
						id: e.id,
						title: e.title,
						priority: e.priority,
						address: e.address,
						deadline: e.deadline,
					})),
			},
		},
	);

	return (
		<TabsWidget
			tabs={[
				{
					id: 'preparedProjects',
					label: 'Подготовка',
					counter: preparedProjects?.length ?? 0,
					children: <PreparedProjectsTab data={preparedProjects ?? []} />,
				},
				{
					id: 'activeProjects',
					label: 'Строятся',
					counter: activeProjects?.length ?? 0,
					children: <ActiveProjectsTab data={activeProjects ?? []} />,
				},
			]}
		/>
	);
}

function ActiveProjectsTab({
	data,
}: {
	data: Pick<
		ProjectEntity,
		'id' | 'title' | 'priority' | 'address' | 'deadline'
	>[];
}) {
	return (
		<ProjectsCollectionWrapper
			borderNone
			illustrationHeight={150}
			className="h-[350px]! md:h-[400px]!"
			description="Нет проектов в процессе строительства"
			isEmpty={data.length === 0}
		>
			<Virtuoso
				className="h-[350px]! md:h-[400px]!"
				data={data}
				itemContent={(_, project) => (
					<ProjectWidgetCard key={project.id} active project={project} />
				)}
			/>
		</ProjectsCollectionWrapper>
	);
}

function PreparedProjectsTab({
	data,
}: {
	data: Pick<
		ProjectEntity,
		'id' | 'title' | 'priority' | 'address' | 'deadline'
	>[];
}) {
	return (
		<ProjectsCollectionWrapper
			borderNone
			illustrationHeight={150}
			className="h-[350px]! md:h-[400px]!"
			description="Нет проектов в стадии подготовки"
			isEmpty={data.length === 0}
		>
			<Virtuoso
				className="h-[350px]! md:h-[400px]!"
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
	project: Pick<
		ProjectEntity,
		'id' | 'title' | 'priority' | 'address' | 'deadline'
	>;
}) {
	return (
		<Link href={routes.constructionProject(project.id)} prefetch={false}>
			<div className="w-full border-b border-black/10 px-[20px] py-[16px] hover:bg-black/10">
				<div className="mb-[6px] flex items-center justify-between">
					<Text variant="subheader-2">{project.title}</Text>
					<PriorityLabel size="s" value={project.priority} />
				</div>
				<div>
					<Text className="text-black/70!" variant="body-2">
						{project.address}
					</Text>
				</div>
				{project.deadline && (
					<div className="flex items-center justify-between gap-[16px] mt-[16px]">
						{project.deadline && (
							<div className="flex items-center gap-[4px]">
								<Icon className="text-black/50!" data={Clock} />
								<Text className="text-black/70!" variant="body-2">
									{formatDateDefault(project.deadline)}
								</Text>
							</div>
						)}

						{/*<div className="flex items-center gap-[8px]">*/}
						{/*<ProjectStageLabel size="s" value={project.stage} />*/}
						{/*{project.material ? (*/}
						{/*	<MaterialLabel size="s" value={project.material} />*/}
						{/*) : null}*/}
						{/*</div>*/}
					</div>
				)}
				{/*{!active && (*/}
				{/*  <div className="mt-[8px]">*/}
				{/*    <Text className="text-[#E9033A]!" variant="body-short">*/}
				{/*      {project.rejectReason}*/}
				{/*    </Text>*/}
				{/*  </div>*/}
				{/*)}*/}
			</div>
		</Link>
	);
}

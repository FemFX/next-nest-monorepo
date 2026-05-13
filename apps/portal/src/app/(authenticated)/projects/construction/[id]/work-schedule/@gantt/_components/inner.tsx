'use client';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { ProjectStatus } from '@manage-easy/sdk/types';
import dynamic from 'next/dynamic';
const Gantt = dynamic(() => import('./gantt').then((e) => e.Gantt), {
	ssr: false,
});

export function ProjectWorkScheduleGanttViewInner({
	projectId,
}: {
	projectId: number;
}) {
	const { data: project } = useGetProject(projectId, {
		query: {
			select: (data) => ({
				status: data.status,
			}),
		},
	});

	return (
		<Gantt
			projectId={projectId}
			projectStatus={project?.status ?? ProjectStatus.Draft}
		/>
	);
}

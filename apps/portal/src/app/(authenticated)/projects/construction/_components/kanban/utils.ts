import { ProjectStatus } from '@manage-easy/sdk/types';

import { ProjectCardProps } from '@/app-configuration/cards/project-card';
import { projectStatusMapper } from '@/app-configuration/mappers/project-status';

export const updateSortIndices = (projects: ProjectCardProps[]) => {
	return projects.map((project, index) => ({ ...project, order: index }));
};

const borderMapper: Record<ProjectStatus, string> = {
	[ProjectStatus.Draft]: 'border-b-black/10',
	[ProjectStatus.OnHold]: 'border-b-black/10',
	[ProjectStatus.Cancelled]: 'border-b-black/10',
	[ProjectStatus.InProgress]: 'border-b-[#BD8E4B]',
	[ProjectStatus.Done]: 'border-b-[#552d8b]',
	[ProjectStatus.Completed]: 'border-b-[#2D8B5D]',
};
export function prepareColumns(data: ProjectCardProps[]) {
	return Object.values(ProjectStatus).map((status) => ({
		status,
		title: projectStatusMapper[status],
		borderClassName: borderMapper[status],
		projects: data
			.filter((project) => project.status === status)
			.sort((a, b) => a.order - b.order),
	}));
}

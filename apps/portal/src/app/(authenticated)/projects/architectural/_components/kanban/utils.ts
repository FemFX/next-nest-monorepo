import {
	type ArchitecturalProjectEntity,
	ArchitecturalProjectStatus,
} from '@manage-easy/sdk/types';

import { architecturalProjectStatusMapper } from '@/app-configuration/mappers/architectural-project-status';

export const updateSortIndices = (projects: ArchitecturalProjectEntity[]) => {
	return projects.map((project, index) => ({ ...project, order: index }));
};

const borderMapper: Record<ArchitecturalProjectStatus, string> = {
	[ArchitecturalProjectStatus.Draft]: 'border-b-black/10',
	[ArchitecturalProjectStatus.OnHold]: 'border-b-black/10',
	[ArchitecturalProjectStatus.Cancelled]: 'border-b-black/10',
	[ArchitecturalProjectStatus.InProgress]: 'border-b-[#BD8E4B]',
	[ArchitecturalProjectStatus.Done]: 'border-b-[#552d8b]',
	[ArchitecturalProjectStatus.Completed]: 'border-b-[#2D8B5D]',
};
export function prepareColumns(data: ArchitecturalProjectEntity[]) {
	return Object.values(ArchitecturalProjectStatus).map((status) => ({
		status,
		title: architecturalProjectStatusMapper[status],
		borderClassName: borderMapper[status],
		projects: data
			.filter((project) => project.status === status)
			.sort((a, b) => a.order - b.order),
	}));
}

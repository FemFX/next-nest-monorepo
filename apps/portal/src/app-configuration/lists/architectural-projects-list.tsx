import {
	type FieldValues,
	type UseControllerProps,
} from '@manage-easy/hook-forms';
import type {
	ArchitecturalProjectEntity,
	ArchitecturalProjectStatus,
} from '@manage-easy/sdk/types';

import { projectStatusMapper } from '@/app-configuration/mappers/project-status';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { useGetArchitecturalProjects } from '@manage-easy/sdk/hooks/architecturalProjects';
import { GroupedSelectableList } from './grouped-base';

const CreateArchitecturalProjectModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-architectural-project').then(
			(e) => e.CreateArchitecturalProjectModal,
		),
	{ ssr: false },
);

export type architecturalProjectsListProps<
	T extends FieldValues = FieldValues,
> = UseControllerProps<T> & {
	multiple?: boolean;
	onSubmit?: () => void;
	excludeIds?: number[];
};

export function ArchitecturalProjectsList<T extends FieldValues = FieldValues>({
	excludeIds,
	...props
}: architecturalProjectsListProps<T>) {
	const { data, isLoading } = useGetArchitecturalProjects();

	return (
		<GroupedSelectableList<T, ProjectsGroup>
			{...props}
			groups={groupProjectsByStatus(data ?? [])}
			mapper={projectStatusMapper}
			isLoading={isLoading}
			getItemKey={(project) => project.id}
			getItemLabel={(project) => project.title}
			getItemKeywords={(project) => [project.title]}
			onActionClick={() => NiceModal.show(CreateArchitecturalProjectModal)}
		/>
	);
}
function groupProjectsByStatus(
	projects: ArchitecturalProjectEntity[],
): ProjectsGroup[] {
	const statusMap = projects.reduce(
		(acc, project) => {
			const { status } = project;
			if (!acc[status]) {
				acc[status] = [];
			}
			acc[status].push(project);
			return acc;
		},
		{} as Record<ArchitecturalProjectStatus, ArchitecturalProjectEntity[]>,
	);

	return (Object.keys(statusMap) as ArchitecturalProjectStatus[]).map(
		(status) => ({
			grouped: status,
			items: statusMap[status],
		}),
	);
}

type ProjectsGroup = {
	grouped: ArchitecturalProjectStatus;
	items: ArchitecturalProjectEntity[];
};

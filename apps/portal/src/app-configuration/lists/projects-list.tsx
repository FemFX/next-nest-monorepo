import {
	type FieldValues,
	type UseControllerProps,
} from '@manage-easy/hook-forms';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import type { ProjectEntity, ProjectStatus } from '@manage-easy/sdk/types';

import { projectStatusMapper } from '@/app-configuration/mappers/project-status';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { GroupedSelectableList } from './grouped-base';

const CreateProjectModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-project').then(
			(e) => e.CreateProjectModal,
		),
	{ ssr: false },
);

export type projectsListProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> & {
		multiple?: boolean;
		onSubmit?: () => void;
		taskId?: number;
	};

export function ProjectsList<T extends FieldValues = FieldValues>(
	props: projectsListProps<T>,
) {
	const { data, isLoading } = useGetProjects({ taskId: props.taskId });

	return (
		<GroupedSelectableList<T, ProjectsGroup>
			{...props}
			groups={groupProjectsByStatus(data ?? [])}
			mapper={projectStatusMapper}
			isLoading={isLoading}
			getItemKey={(project) => project.id}
			getItemLabel={(project) => project.title}
			getItemKeywords={(project) => [project.title]}
			onActionClick={() => NiceModal.show(CreateProjectModal)}
		/>
	);
}
function groupProjectsByStatus(projects: ProjectEntity[]): ProjectsGroup[] {
	const statusMap = projects.reduce(
		(acc, project) => {
			const { status } = project;
			if (!acc[status]) {
				acc[status] = [];
			}
			acc[status].push(project);
			return acc;
		},
		{} as Record<ProjectStatus, ProjectEntity[]>,
	);

	return (Object.keys(statusMap) as ProjectStatus[]).map((status) => ({
		grouped: status,
		items: statusMap[status],
	}));
}

type ProjectsGroup = {
	grouped: ProjectStatus;
	items: ProjectEntity[];
};

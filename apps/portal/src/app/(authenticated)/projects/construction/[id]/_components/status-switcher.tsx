'use client';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowToggle, DropdownMenu } from '@gravity-ui/uikit';
import { ProjectStatus } from '@manage-easy/sdk/types';

import { ProjectStatusLabel } from '@/app-configuration/labels/project-status';
import { projectStatusOptions } from '@/app-configuration/mappers/project-status';

import { useUser } from '@/components/providers/session.provider';
import { dynamicComponent } from '@/utils/dynamic-component';
import {
	useGetProject,
	useGetProjectInProgressCriteria,
} from '@manage-easy/sdk/hooks/projects';
import { useRouter } from 'next/navigation';

const UpdateProjectStatusDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/update-project-status').then(
		(e) => e.UpdateProjectStatusDialog,
	),
);

export function ProjectStatusSwitcher({
	projectId,
	value: initialValue,
}: {
	projectId: number;
	value: ProjectStatus;
}) {
	const user = useUser();
	const router = useRouter();

	const { data, isPending } = useGetProject(projectId, {
		query: {
			select: (data) => data.status,
		},
	});
	const status = data ?? initialValue;
	const { data: inProgressCriteria } =
		useGetProjectInProgressCriteria(projectId);

	const isReadyForInProgress =
		inProgressCriteria && Object.values(inProgressCriteria).every(Boolean);

	const canEditStatus =
		(user.isAdmin || user.role === 'Director') &&
		!isPending &&
		isReadyForInProgress;

	return (
		<>
			{canEditStatus ? (
				<DropdownMenu
					size="m"
					items={projectStatusOptions
						.filter((s) => (s.value as ProjectStatus) !== ProjectStatus.Draft)
						.map((e) => ({
							action: () =>
								NiceModal.show(UpdateProjectStatusDialog, {
									projectId,
									status: e.value as ProjectStatus,
									onSuccess: () => {
										window.location.reload();
										router.refresh();
									},
								}),
							text: e.content,
							disabled: status === e.value,
						}))}
					renderSwitcher={({ onClick }) => (
						<ProjectStatusLabel
							className="rounded-[24px]!"
							size="m"
							value={status}
							onClick={onClick}
						>
							<ArrowToggle className="ml-2" />
						</ProjectStatusLabel>
					)}
				/>
			) : (
				<ProjectStatusLabel value={status} />
			)}
		</>
	);
}

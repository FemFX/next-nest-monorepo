'use client';
import { ArrowToggle, DropdownMenu } from '@gravity-ui/uikit';
import { useUpdateArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';
import type { ArchitecturalProjectStatus } from '@manage-easy/sdk/types';

import { ArchitecturalProjectStatusLabel } from '@/app-configuration/labels/architectural-project-status';
import { architecturalProjectStatusOptions } from '@/app-configuration/mappers/architectural-project-status';

export function ArchitecturalProjectStatusSwitcher({
	projectId,
	value,
}: {
	projectId: number;
	value: ArchitecturalProjectStatus;
}) {
	const { mutateAsync: updateProject } = useUpdateArchitecturalProject();

	return (
		<DropdownMenu
			size="m"
			items={architecturalProjectStatusOptions.map((e) => ({
				action: () =>
					updateProject({
						id: projectId,
						data: {
							status: e.value as ArchitecturalProjectStatus,
						},
					}),
				text: e.content,
				disabled: value === e.value,
			}))}
			renderSwitcher={({ onClick }) =>
				value ? (
					<ArchitecturalProjectStatusLabel
						className="rounded-[24px]!"
						size="m"
						value={value}
						onClick={onClick}
					>
						<ArrowToggle className="ml-2" />
					</ArchitecturalProjectStatusLabel>
				) : (
					'Загрузка...'
				)
			}
		/>
	);
}

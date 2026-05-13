import { FormField, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import {
	getArchitecturalProjectsQueryKey,
	useLinkArchitecturalProject,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import { LinkArchitecturalProject } from '@manage-easy/sdk/types';
import { linkArchitecturalProjectSchema } from '@manage-easy/sdk/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { ArchitecturalProjectSelect } from '../form-controls/architectural-project';

export function LinkArchitecturalProjectForm({
	projectId,
	onSuccess,
	excludeIds,
}: {
	projectId: number;
	excludeIds: number[];
	onSuccess?: () => void;
}) {
	const [architecturalProjectId, setArchitecturalProjectId] = useState<
		number | null
	>(null);
	const queryClient = useQueryClient();
	const form = useForm<LinkArchitecturalProject>({
		resolver: zodResolver(linkArchitecturalProjectSchema),
		mode: 'onChange',
		defaultValues: { projectId },
	});

	const { mutateAsync: linkArchitecturalProject } = useLinkArchitecturalProject(
		{
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getArchitecturalProjectsQueryKey({
							isArchived: false,
							projectId,
						}),
					});
					form.reset();
					onSuccess?.();
				},
			},
		},
	);

	return (
		<FormWrapper
			submitButtonText="Сохранить"
			form={form}
			onSubmit={(data) => {
				if (architecturalProjectId) {
					linkArchitecturalProject({
						id: architecturalProjectId,
						data: { projectId },
					});
				}
			}}
		>
			<FormField label="Архитектурный проект" required>
				<ArchitecturalProjectSelect
					onSuccess={(e) => {
						if (e) {
							form.setValue('projectId', e.id);
						}
					}}
					value={architecturalProjectId}
					onUpdate={setArchitecturalProjectId}
					excludeIDs={excludeIds}
					name="projectId"
				/>
				{/* <ArchitecturalProjectsList name='projectId' excludeIds={excludeIds} control={form.control} multiple={false} /> */}
			</FormField>
		</FormWrapper>
	);
}

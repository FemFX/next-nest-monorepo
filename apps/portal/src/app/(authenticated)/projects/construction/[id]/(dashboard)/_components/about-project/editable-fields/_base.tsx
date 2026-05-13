import type { PropsWithChildren, ReactNode } from 'react';

import { useUpdateProject } from '@manage-easy/sdk/hooks/projects';
import type { ProjectEntity } from '@manage-easy/sdk/types';
import type { updateProjectDtoSchema } from '@manage-easy/sdk/zod';
import type { z } from 'zod';

import { DefinitionListEditableField } from '@/components/ui/editable-field';

export function ProjectEditableField({
	project,
	title,
	field,
	children,
	values,
}: PropsWithChildren<{
	project: ProjectEntity;
	title: string;
	field: ReactNode;
	values: z.infer<typeof updateProjectDtoSchema>;
}>) {
	const { mutateAsync: updateProject, isPending } = useUpdateProject();

	return (
		<DefinitionListEditableField
			isLoading={isPending}
			title={title}
			field={field}
			onSubmit={async () => {
				await updateProject({ id: project.id, data: values });
			}}
		>
			{children}
		</DefinitionListEditableField>
	);
}

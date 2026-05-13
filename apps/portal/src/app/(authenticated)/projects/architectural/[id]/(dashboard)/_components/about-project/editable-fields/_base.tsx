import type { PropsWithChildren, ReactNode } from 'react';

import { useUpdateArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';
import type { updateArchitecturalProjectDtoSchema } from '@manage-easy/sdk/zod';
import type { z } from 'zod';

import { DefinitionListEditableField } from '@/components/ui/editable-field';

export function ArchitecturalProjectEditableField({
	project,
	title,
	field,
	children,
	values,
}: PropsWithChildren<{
	project: NonNullable<ArchitecturalProjectEntity>;
	title: string;
	field: ReactNode;
	values: z.infer<typeof updateArchitecturalProjectDtoSchema>;
}>) {
	const { mutateAsync: updateProject, isPending } =
		useUpdateArchitecturalProject();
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

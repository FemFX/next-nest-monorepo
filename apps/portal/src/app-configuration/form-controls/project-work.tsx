import { useMemo } from 'react';

import { Select, type SelectProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetProjectWorkOptions } from '@manage-easy/sdk/hooks/projectsWorks';

export function ProjectWorkSelect<T extends FieldValues = FieldValues>({
	projectId,
	className,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	projectId: number;
}) {
	const { data, isLoading } = useGetProjectWorkOptions({
		projectId,
	});

	const options = useMemo(
		() => (data ?? []).map(({ data: _, ...e }) => ({ ...e })),
		[data],
	);

	return (
		<Select
			size="l"
			filterable
			loading={isLoading}
			options={options}
			className={cn('w-full', className)}
			{...props}
		/>
	);
}

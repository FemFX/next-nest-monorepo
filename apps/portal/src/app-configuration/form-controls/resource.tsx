import { useMemo } from 'react';

import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetResourcesOptions } from '@manage-easy/sdk/hooks/resources';

export function ResourceSelect<T extends FieldValues = FieldValues>(
	props: Omit<SelectProps<T>, 'options'>,
) {
	const { data, isLoading } = useGetResourcesOptions();

	const options = useMemo(
		() => (data ?? []).map(({ data: _, ...e }) => e),
		[data],
	);

	return <Select filterable loading={isLoading} options={options} {...props} />;
}

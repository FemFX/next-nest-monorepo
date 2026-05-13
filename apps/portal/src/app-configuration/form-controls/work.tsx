import { useMemo } from 'react';

import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetWorksOptions } from '@manage-easy/sdk/hooks/works';

export function WorkSelect<T extends FieldValues = FieldValues>(
	props: Omit<SelectProps<T>, 'options'>,
) {
	const { data, isLoading } = useGetWorksOptions();

	const options = useMemo(
		() => (data ?? []).map(({ data: _, ...e }) => ({ ...e })),
		[data],
	);

	return <Select filterable loading={isLoading} options={options} {...props} />;
}

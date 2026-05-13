import { type FieldValues } from '@manage-easy/hook-forms';
import { useGetWorks } from '@manage-easy/sdk/hooks/works';

import { ListProps, SelectableList } from './base';

export function WorksList<T extends FieldValues = FieldValues>(
	props: ListProps<T>,
) {
	const { data, isLoading } = useGetWorks();

	return (
		<SelectableList
			{...props}
			data={data}
			isLoading={isLoading}
			getItemKey={(work) => work.id}
			getItemLabel={(work) => work.title}
			getItemKeywords={(work) => [work.title]}
		/>
	);
}

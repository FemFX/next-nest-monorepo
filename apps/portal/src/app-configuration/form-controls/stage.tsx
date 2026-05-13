import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetStagesOptions } from '@manage-easy/sdk/hooks/stages';

export function StageSelect<T extends FieldValues = FieldValues>(
	props: Omit<SelectProps<T>, 'options'>,
) {
	const { data, isLoading } = useGetStagesOptions();

	return (
		<Select filterable loading={isLoading} options={data ?? []} {...props} />
	);
}

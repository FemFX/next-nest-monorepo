import { CustomFilterProps, SelectFilter } from '@manage-easy/data-table';
import { useGetUsersOptions } from '@manage-easy/sdk/hooks/users';

export function UserFilter({
	model,
	onModelChange,
	...rest
}: CustomFilterProps) {
	const { data: users } = useGetUsersOptions();

	return SelectFilter(
		`${rest.column.getColId()}.id`,
		rest.column.getColDef().headerName ?? '',
		users ?? [],
		true,
	)({ model, onModelChange } as CustomFilterProps);
}

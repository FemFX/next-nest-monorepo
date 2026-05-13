import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetUsersOptions } from '@manage-easy/sdk/hooks/users';
import type { Role, UserEntity } from '@manage-easy/sdk/types';

import { CreateUserButton } from '../create-buttons/create-user-button';
import { BaseFormSelect } from './_base-form-select';

export function UserSelect<T extends FieldValues = FieldValues>({
	excludeMe,
	excludeIDs,
	projectId,
	role,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	excludeMe?: boolean;
	projectId?: number;
	excludeIDs?: number[];
	role?: Role;
	onSuccess?: (data?: UserEntity) => void;
}) {
	const { data, isLoading } = useGetUsersOptions({
		excludeMe,
		excludeIDs,
		role,
		projectId,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateUserButton size="s" onSuccess={onSuccess} isFlat />
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите пользователя"
			{...props}
		/>
	);
}

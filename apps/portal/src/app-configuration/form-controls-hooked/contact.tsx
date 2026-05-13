import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetContactsOptions } from '@manage-easy/sdk/hooks/contacts';
import type { ContactEntity } from '@manage-easy/sdk/types';

import { CreateContactButton } from '../create-buttons/create-contact-button';
import { BaseFormSelect } from './_base-form-select';

export function ContactSelect<T extends FieldValues = FieldValues>({
	unassociatedWithUserOnly = false,
	onSuccess,
	excludeWithCounterpartyId,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	unassociatedWithUserOnly?: boolean;
	excludeWithCounterpartyId?: number;
	onSuccess?: (data?: ContactEntity) => void;
}) {
	const { data, isLoading } = useGetContactsOptions({
		unassociatedWithUserOnly,
		excludeWithCounterpartyId,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateContactButton size="s" onSuccess={onSuccess} isFlat />
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите контакт"
			{...props}
		/>
	);
}

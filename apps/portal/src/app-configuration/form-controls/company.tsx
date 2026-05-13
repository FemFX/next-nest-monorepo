import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetCompanyLegalEntityOptions } from '@manage-easy/sdk/hooks/legalEntities';
import { CompanyLegalEntity } from '@manage-easy/sdk/types';
import { CreateCompanyButton } from '../create-buttons/create-company-button';

export function CompanySelect<T extends FieldValues = FieldValues>({
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options' | 'value' | 'onUpdate'> & {
	value: number | null;
	onUpdate: (value: number | null) => void;
	onSuccess?: (data?: CompanyLegalEntity) => void;
}) {
	const { data, isLoading } = useGetCompanyLegalEntityOptions();

	return (
		<Select
			placeholder="Выберите компанию"
			filterable
			loading={isLoading}
			options={data}
			{...props}
			value={
				props.value === null || !props.value ? [] : [props.value.toString()]
			}
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateCompanyButton onSuccess={onSuccess} isFlat />
				</>
			)}
			onUpdate={(values) => {
				props.onUpdate(values[0] ? Number(values[0]) : null);
			}}
		/>
	);
}

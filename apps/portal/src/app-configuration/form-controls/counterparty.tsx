import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetCounterpartyOptions } from '@manage-easy/sdk/hooks/counterparties';
import type {
	CounterpartyCategory,
	CounterpartyEntity,
} from '@manage-easy/sdk/types';
import { CreateCounterpartyButton } from '../create-buttons/create-counterparty-button';

export function CounterpartySelect<T extends FieldValues = FieldValues>({
	categories,
	multiple = false,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options' | 'value' | 'onUpdate'> & {
	value: number | number[] | null;
	onUpdate: (value: number | number[] | null) => void;
	categories: CounterpartyCategory[];
	multiple?: boolean;
	onSuccess?: (data?: CounterpartyEntity) => void;
}) {
	const { data, isLoading } = useGetCounterpartyOptions({
		categories,
	});

	return (
		<Select
			filterable
			loading={isLoading}
			options={data ?? []}
			{...props}
			multiple={multiple}
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<div className="p-[4px] pt-0">
						<CreateCounterpartyButton
							categories={categories}
							onSuccess={onSuccess}
							size="s"
							width="max"
						/>
					</div>
				</>
			)}
			value={
				props.value === null || !props.value
					? []
					: multiple
						? Array.isArray(props.value)
							? props.value.map(String)
							: [props.value.toString()]
						: [props.value.toString()]
			}
			onUpdate={(values) => {
				if (multiple) {
					props.onUpdate(values.length > 0 ? values.map(Number) : null);
				} else {
					props.onUpdate(values[0] ? Number(values[0]) : null);
				}
			}}
		/>
	);
}

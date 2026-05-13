import { counterpartyCategoryOptions } from '@/app-configuration/mappers/counterparty-category';

import { FieldValues, Select, SelectProps } from '@manage-easy/hook-forms';

import { CounterpartyCategory } from '@manage-easy/sdk/types';
import { CounterpartyCategoryEmptyLabel } from './counterparty-category-label';

export function CounterpartyCategorySelect<
	T extends FieldValues = FieldValues,
>({ name, control, ...props }: Omit<SelectProps<T>, 'options' | 'multiple'>) {
	return (
		<Select
			control={control}
			options={counterpartyCategoryOptions}
			name={name}
			multiple
			placeholder="Категории контрагента"
			renderOption={(opt) => {
				return (
					<div className="flex items-center gap-1.5">
						<CounterpartyCategoryEmptyLabel
							category={opt.value as CounterpartyCategory}
						/>
						{opt.content}
					</div>
				);
			}}
			{...props}
		/>
	);
}

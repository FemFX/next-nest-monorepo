import { useCallback } from 'react';

import type { IDoesFilterPassParams } from 'ag-grid-community';
import { type CustomFilterProps, useGridFilter } from 'ag-grid-react';
import get from 'lodash/get';

export function SelectFilter<TData>(
	key: string,
	label: string,
	options: { content: string; value: string }[],
	int?: boolean,
) {
	return function SelectFilter({
		model,
		onModelChange,
	}: CustomFilterProps<TData>) {
		const doesFilterPass = useCallback(
			(params: IDoesFilterPassParams<TData>) => {
				const fieldValue = get(params.data, key);

				return fieldValue === model;
			},

			[model, key],
		);

		useGridFilter({
			doesFilterPass,
		});

		return (
			<div className="ag-filter-body-wrapper ag-simple-filter-body-wrapper">
				<div>{label}</div>
				<select
					onChange={({ target: { value } }) =>
						onModelChange(value === '' ? null : int ? Number(value) : value)
					}
					value={model || ''}
				>
					<option value="">Все</option>
					{options.map(({ content, value }) => (
						<option key={value} value={value}>
							{content}
						</option>
					))}
				</select>
			</div>
		);
	};
}

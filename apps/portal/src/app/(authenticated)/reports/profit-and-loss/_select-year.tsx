'use client';
import { Select } from '@gravity-ui/uikit';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useMemo } from 'react';

export function SelectYear() {
	const currentYear = new Date().getFullYear();
	const [selectedYear, setSelectedYear] = useQueryState(
		'year',
		parseAsInteger.withDefault(currentYear),
	);

	const years = useMemo(() => {
		const startYear = currentYear - 3;
		const endYear = currentYear + 3;
		const yearOptions = [];
		for (let year = startYear; year <= endYear; year++) {
			yearOptions.push({ value: year.toString(), content: year.toString() });
		}
		return yearOptions;
	}, [currentYear]);

	return (
		<Select
			options={years}
			value={[selectedYear.toString()]}
			onUpdate={async (value) => {
				const year = Number.parseInt(value[0], 10);
				await setSelectedYear(year);
			}}
			size="l"
			label="Выберите год: "
		/>
	);
}

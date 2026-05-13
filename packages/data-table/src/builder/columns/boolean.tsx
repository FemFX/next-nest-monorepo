import { Text } from '@gravity-ui/uikit';
import { BaseColumn } from '../base-column';
import type { DataTableColumnOptionalProps } from '../types';

export function BooleanColumn({
	value,
}: DataTableColumnOptionalProps<boolean>) {
	return (
		<BaseColumn
			value={value ? 'Да' : 'Нет'}
			renderValue={(bool) => <Text variant="body-1">{bool}</Text>}
		/>
	);
}

import { Text, Tooltip } from '@gravity-ui/uikit';
import dayjs from 'dayjs';

import { BaseColumn } from '../base-column';
import type { DataTableColumnOptionalProps } from '../types';

export function DateColumn({ value }: DataTableColumnOptionalProps<string>) {
	return (
		<BaseColumn
			value={value ? dayjs(value) : null}
			renderValue={(date) => (
				<Tooltip content={date.format('DD.MM.YYYY hh:mm:ss')} openDelay={0}>
					<Text variant="body-1">{date.format('DD.MM.YYYY')}</Text>
				</Tooltip>
			)}
		/>
	);
}

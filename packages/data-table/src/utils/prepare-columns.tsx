import { Ellipsis } from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';

import type { Actions, Column } from '../types';

export function prepareColumns<T>(
	columns: Column<T>[],
	actions?: Actions<T>,
): Column<T>[] {
	const resColumns: Column<T>[] = [];
	if (typeof actions !== 'undefined') {
		resColumns.push({
			maxWidth: 80,
			sortable: false,
			pinned: 'right',
			filter: false,
			cellRenderer: ({ data: row }: { data: T }) => (
				<DropdownMenu
					items={actions(row)}
					switcherWrapperClassName="g-data-table__dropdown-cell"
					popupProps={{
						placement: 'left-start',
					}}
					renderSwitcher={(props) => (
						<Button view="flat-secondary" {...props}>
							<Icon data={Ellipsis} />
						</Button>
					)}
					menuProps={{
						size: 'm',
					}}
				/>
			),
		});
	}
	return [...resColumns, ...columns];
}

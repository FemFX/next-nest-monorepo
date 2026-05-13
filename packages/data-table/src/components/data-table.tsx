import { GridOptions } from 'ag-grid-community';
import { ReactNode } from 'react';
import { type Actions, BulkActions, Column } from '../types';
import { DataTableInner } from './data-table-inner';
import { DataTableWrapper } from './data-table-wrapper';

export type DataTableProps<TData> = {
	gridId: string;
	data: TData[];
	columns: Column<TData>[];
	footerSlot?: ReactNode;
	actions?: Actions<TData>;
	bulkActions?: BulkActions<TData> | 'external';
} & Omit<GridOptions<TData>, 'rowData' | 'columnDefs'>;

export function DataTable<TData>({
	gridId,
	data,
	columns,
	actions,
	bulkActions,
	...options
}: DataTableProps<TData>) {
	return (
		<DataTableWrapper
			gridId={gridId}
			data={data}
			columns={columns}
			actions={actions}
			bulkActions={bulkActions}
		>
			<DataTableInner gridId={gridId} {...options} />
		</DataTableWrapper>
	);
}

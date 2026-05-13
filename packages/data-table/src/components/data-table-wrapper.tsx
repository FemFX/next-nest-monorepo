import { PropsWithChildren, useMemo } from 'react';
import { AgGridProvider } from '../context';
import { Actions, BulkActions, Column } from '../types';
import { prepareColumns } from '../utils/prepare-columns';

export function DataTableWrapper<TData>({
	gridId,
	children,
	data,
	columns: externalColumns,
	actions,
	bulkActions,
}: PropsWithChildren<{
	gridId: string;
	data: TData[];
	columns: Column<TData>[];
	actions?: Actions<TData>;
	bulkActions?: BulkActions<TData> | 'external';
}>) {
	const columns = useMemo(
		() => prepareColumns(externalColumns, actions),
		[externalColumns, actions],
	);

	return (
		<AgGridProvider
			gridId={gridId}
			data={data}
			columns={columns}
			bulkActions={bulkActions}
		>
			{children}
		</AgGridProvider>
	);
}

import { Card } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { GridOptions } from 'ag-grid-community';
import { useSearchParams } from 'next/navigation';
import { ReactNode, useMemo } from 'react';
import { useAgGridContext } from '../context';
import { AgGridAdapter } from './adapter/adapter';
import { DataTableBulkActions } from './bulk-actions/bulk-actions';
import { DataTableFooter } from './footer';

function useQuery() {
	const searchParams = useSearchParams();
	const query = searchParams.get('query')?.trim() ?? '';
	if (query.length < 2) {
		return undefined;
	}

	return query;
}

export function DataTableInner<TData>({
	className,
	footerSlot,
	...props
}: {
	gridId: string;
	className?: string;
	footerSlot?: ReactNode;
} & GridOptions<TData>) {
	const { bulkActions } = useAgGridContext<TData>();

	const query = useQuery();

	const rowSelection = useMemo(
		() =>
			typeof bulkActions !== 'undefined'
				? { mode: 'multiRow' as const }
				: undefined,
		[bulkActions],
	);

	return (
		<Card view="raised" className={cn('g-data-table', className)}>
			<div className="ag-theme-quartz g-data-table__grid">
				<AgGridAdapter
					rowSelection={rowSelection}
					{...props}
					quickFilterText={query}
				/>
			</div>
			<DataTableFooter footerSlot={footerSlot} />
			{bulkActions && bulkActions !== 'external' ? (
				<DataTableBulkActions<TData> bulkActions={bulkActions} />
			) : null}
		</Card>
	);
}

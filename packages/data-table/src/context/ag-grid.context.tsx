'use client';

import { ColDef, ColGroupDef } from 'ag-grid-community';
import type { AgGridReact } from 'ag-grid-react';
import {
	type Dispatch,
	PropsWithChildren,
	type RefObject,
	type SetStateAction,
	useCallback,
	useRef,
	useState,
} from 'react';
import { createContext, use } from 'react';
import { getGridSettings } from '../hooks/use-ag-grid';
import { BulkActions } from '../types';

type AgGridContextState<TData> = {
	gridRef: RefObject<AgGridReact<TData> | null>;

	selectedRows: TData[];
	setSelectedRows: Dispatch<SetStateAction<TData[]>>;

	deselectAll: () => void;

	page: number;
	setPage: Dispatch<SetStateAction<number>>;

	pageCount: number;
	setPageCount: Dispatch<SetStateAction<number>>;

	pageSize: number;
	setPageSize: Dispatch<SetStateAction<number>>;

	data: TData[];
	columns: (ColDef<TData> | ColGroupDef<TData>)[];

	bulkActions?: BulkActions<TData> | 'external';
};

const AgGridContext = createContext<AgGridContextState<unknown> | null>(null);

const defaultPageSize = 50;

export function AgGridProvider<TData>({
	gridId,
	children,
	data,
	columns,
	bulkActions,
}: PropsWithChildren<{
	gridId: string;
	data: TData[];
	columns: (ColDef<TData> | ColGroupDef<TData>)[];
	bulkActions?: BulkActions<TData> | 'external';
}>) {
	const gridRef = useRef<AgGridReact<TData>>(null);

	const [selectedRows, setSelectedRows] = useState<TData[]>([]);
	const [page, setPage] = useState(
		getGridSettings(gridId)?.pagination.currentPage ?? 0,
	);
	const [pageCount, setPageCount] = useState(
		Math.ceil(data.length / defaultPageSize),
	);
	const [pageSize, setPageSize] = useState(defaultPageSize);

	const deselectAll = useCallback(() => {
		// setSelectedRows([]); TODO?
		gridRef.current?.api.deselectAll();
	}, []);

	return (
		<AgGridContext
			value={
				{
					gridRef,
					selectedRows,
					setSelectedRows,
					page,
					setPage,
					pageCount,
					setPageCount,
					pageSize,
					setPageSize,
					data,
					columns,
					deselectAll,
					bulkActions,
				} as AgGridContextState<unknown>
			}
		>
			{children}
		</AgGridContext>
	);
}

export function useAgGridContext<TData>() {
	const ctx = use(AgGridContext);
	if (!ctx) {
		throw new Error('useAgGridContext must be used within a AgGridProvider');
	}

	return ctx as AgGridContextState<TData>;
}

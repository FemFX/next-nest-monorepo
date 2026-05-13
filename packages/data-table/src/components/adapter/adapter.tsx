import {
	CellApiModule,
	ClientSideRowModelApiModule,
	ClientSideRowModelModule,
	ColumnApiModule,
	ColumnAutoSizeModule,
	CustomFilterModule,
	DateFilterModule,
	EventApiModule,
	GridOptions,
	GridStateModule,
	LocaleModule,
	NumberFilterModule,
	PaginationModule,
	QuickFilterModule,
	RenderApiModule,
	RowApiModule,
	RowSelectionModule,
	RowStyleModule,
	ScrollApiModule,
	TextFilterModule,
	ValidationModule,
	iconSetAlpine,
	themeQuartz,
} from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { useCallback, useMemo } from 'react';
import { useAgGrid } from '../../hooks/use-ag-grid';
import './styles.scss';
import { cn } from '@manage-easy/cn';
import type { ColDef } from 'ag-grid-community';
import { SelectionColumnDef } from 'ag-grid-community';
import type {
	SizeColumnsToContentStrategy,
	SizeColumnsToFitGridStrategy,
	SizeColumnsToFitProvidedWidthStrategy,
} from 'ag-grid-community';
import Fuse from 'fuse.js';
import { pageSizes } from '../../constants/page-sizes';
import { useAgGridContext } from '../../context';
import { AG_GRID_LOCALE_RU } from '../../locales/ru';
import { DataTableEmptyState } from '../empty-state/empty-state';

export function AgGridAdapter<TData>({
	gridId,
	className,
	...baseOptions
}: {
	gridId: string;
	className?: string;
} & GridOptions<TData>) {
	const options = useAgGrid<TData>(gridId, baseOptions);
	const { gridRef, pageSize, data, columns } = useAgGridContext<TData>();

	const quickFilterParser = useCallback((quickFilter: string) => {
		const quickFilterParts: string[] = [];
		let lastSpaceIndex = -1;
		const isQuote = (index: number) => quickFilter[index] === '"';
		const getQuickFilterPart = (
			lastSpaceIndex: number,
			currentIndex: number,
		) => {
			const startsWithQuote = isQuote(lastSpaceIndex + 1);
			const endsWithQuote = isQuote(currentIndex - 1);
			const startIndex =
				startsWithQuote && endsWithQuote
					? lastSpaceIndex + 2
					: lastSpaceIndex + 1;
			const endIndex =
				startsWithQuote && endsWithQuote ? currentIndex - 1 : currentIndex;
			return quickFilter.slice(startIndex, endIndex);
		};
		for (let i = 0; i < quickFilter.length; i++) {
			const char = quickFilter[i];
			if (char === ' ') {
				if (!isQuote(lastSpaceIndex + 1) || isQuote(i - 1)) {
					quickFilterParts.push(getQuickFilterPart(lastSpaceIndex, i));
					lastSpaceIndex = i;
				}
			}
		}
		if (lastSpaceIndex !== quickFilter.length - 1) {
			quickFilterParts.push(
				getQuickFilterPart(lastSpaceIndex, quickFilter.length),
			);
		}
		return quickFilterParts;
	}, []);

	const quickFilterMatcher = useCallback(
		(quickFilterParts: string[], rowQuickFilterAggregateText: string) => {
			const fuse = new Fuse([rowQuickFilterAggregateText], fuseOptions);
			return quickFilterParts.some((part) => {
				const result = fuse.search(part);
				return (
					result.length > 0 && (result[0]?.score ?? 0) <= fuseOptions.threshold
				);
			});
		},
		[],
	);

	const defaultColDef = useMemo(
		() =>
			({
				filter: true,
				suppressMovable: false,
				// getQuickFilterText: () => {
				// 	return '';
				// }, TODO?
				...options.defaultColDef,
			}) satisfies ColDef<TData>,
		[options.defaultColDef],
	);
	const selectionColumnDef = useMemo(
		() =>
			({
				sortable: true,
				resizable: true,
				width: 50,
				suppressHeaderMenuButton: false,
				pinned: 'left',
				...options.selectionColumnDef,
			}) satisfies SelectionColumnDef,
		[options.selectionColumnDef],
	);
	const autoSizeStrategy = useMemo<
		| SizeColumnsToFitGridStrategy
		| SizeColumnsToFitProvidedWidthStrategy
		| SizeColumnsToContentStrategy
	>(
		() => ({
			type: 'fitCellContents',
			...options.autoSizeStrategy,
		}),
		[options.autoSizeStrategy],
	);

	return (
		<AgGridReact<TData>
			ref={gridRef}
			className={cn('g-data-table__ag-grid', className)}
			modules={modules}
			theme={appTheme}
			localeText={AG_GRID_LOCALE_RU}
			animateRows
			alwaysShowVerticalScroll
			alwaysShowHorizontalScroll
			cacheQuickFilter
			suppressPaginationPanel
			pagination
			suppressMenuHide={false}
			suppressMovableColumns
			paginationPageSizeSelector={pageSizes}
			noRowsOverlayComponent={DataTableEmptyState}
			paginationPageSize={pageSize}
			quickFilterMatcher={quickFilterMatcher}
			quickFilterParser={quickFilterParser}
			{...options}
			autoSizeStrategy={autoSizeStrategy}
			defaultColDef={defaultColDef}
			selectionColumnDef={selectionColumnDef}
			rowData={data}
			columnDefs={columns}
		/>
	);
}

const modules = [
	ValidationModule,
	ColumnAutoSizeModule,
	PaginationModule,
	TextFilterModule,
	NumberFilterModule,
	DateFilterModule,
	CustomFilterModule,
	QuickFilterModule,
	RowSelectionModule,
	LocaleModule,
	GridStateModule,
	ColumnApiModule,
	RowApiModule,
	CellApiModule,
	ScrollApiModule,
	RenderApiModule,
	EventApiModule,
	ClientSideRowModelApiModule,
	ClientSideRowModelModule,
	RowStyleModule,
];

const appTheme = themeQuartz.withPart(iconSetAlpine).withParams({
	accentColor: '#638FFF',
	backgroundColor: '#ffffff',
	borderColor: '#0000001A',
	browserColorScheme: 'light',
	cellTextColor: '#000000',
	columnBorder: false,
	fontFamily: {
		googleFont: 'Inter',
	},
	fontSize: 13,
	foregroundColor: '#000000D9',
	headerBackgroundColor: '#FFFFFF',
	headerFontFamily: {
		googleFont: 'Inter',
	},
	headerFontSize: 13,
	headerFontWeight: 600,
	headerTextColor: '#000000D9',
	iconSize: 16,
	oddRowBackgroundColor: '#FFFFFF',
	rowBorder: true,
	sidePanelBorder: true,
	spacing: 8,
	wrapperBorder: true,
	wrapperBorderRadius: 12,
});

const fuseOptions = {
	isCaseSensitive: false,
	findAllMatches: true,
	includeMatches: false,
	includeScore: true,
	useExtendedSearch: false,
	threshold: 0.4,
	location: 0,
	// distance: 2,
	distance: 100,
	maxPatternLength: 32,
	minMatchCharLength: 2,
};

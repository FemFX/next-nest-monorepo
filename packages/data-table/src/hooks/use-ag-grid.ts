'use client';
import {
	BodyScrollEndEvent,
	ColumnState,
	GridApi,
	GridOptions,
} from 'ag-grid-community';
import { useCallback, useRef } from 'react';
import { useAgGridContext } from '../context';

type GridSettings = {
	columnState: ColumnState[];
	groupState: {
		groupId: string;
		open: boolean;
	}[];
	filterState: { [key: string]: unknown };
	pagination: {
		currentPage: number;
		pageSize: number;
	};
};

type ScrollPosition = {
	// topIndex: number;
	leftColumn?: string;
};

export const getGridStorageKey = (gridId: string, scope: string) =>
	`manage-easy:grid:${gridId}:${scope}`;

export const getGridSettings = (gridId: string) => {
	if (typeof window === 'undefined') {
		return null;
	}

	const key = getGridStorageKey(gridId, 'settings');
	const json = localStorage.getItem(key);
	return json ? (JSON.parse(json) as GridSettings) : null;
};

// Отключение анимаций при загрузке, чтобы колонки не дёргались
function disableGridAnimations() {
	if (typeof window === 'undefined') {
		return null;
	}

	const style = document.createElement('style');
	style.innerHTML =
		'.ag-header-cell, .ag-cell-value { transition: none !important; }';
	document.head.appendChild(style);
	return style;
}

// Возвращение анимаций обратно, спустя короткую паузу
function enableGridAnimations(styleElement: HTMLStyleElement) {
	setTimeout(() => {
		document.head.removeChild(styleElement);
	}, 300);
}

export function useAgGrid<TData>(
	gridId: string,
	baseOptions: Omit<GridOptions<TData>, 'rowData' | 'columnDefs'> & {
		className?: string;
	},
): GridOptions<TData> {
	const gridReadyRef = useRef<boolean>(false);

	const { setSelectedRows, setPage, setPageCount, setPageSize, gridRef } =
		useAgGridContext<TData>();

	const saveGridSettings = useCallback(
		(api: GridApi<TData>) => {
			// Проверка, что grid уже прорисовался, чтобы не перезаписать состояние раньше времени
			if (!gridReadyRef.current) return;

			const key = getGridStorageKey(gridId, 'settings');
			const state: GridSettings = {
				columnState: api.getColumnState(),
				groupState: api.getColumnGroupState(),
				filterState: api.getFilterModel(),
				pagination: {
					currentPage: api.paginationGetCurrentPage(),
					pageSize: api.paginationGetPageSize(),
				},
			};
			localStorage.setItem(key, JSON.stringify(state));
		},
		[gridId],
	);

	const saveGridPosition = useCallback(
		(event: BodyScrollEndEvent<TData>) => {
			if (!gridReadyRef.current) return;

			const allVisibleColsNotPinned = event.api
				.getAllDisplayedColumns()
				.filter((col) => !col.isPinned() && col.isVisible());

			const secondLeftMostIndex = allVisibleColsNotPinned.findIndex(
				(col) => (col.getLeft() ?? 0) > event.left,
			);

			const scrollInfo: ScrollPosition = {
				// TODO: restore
				// topIndex: event.api.getModel().getRowIndexAtPixel(event.top),
				leftColumn:
					secondLeftMostIndex <= 1
						? undefined
						: allVisibleColsNotPinned[secondLeftMostIndex - 1]?.getId(),
			};
			const key = getGridStorageKey(gridId, 'scroll-position');
			localStorage.setItem(key, JSON.stringify(scrollInfo));
		},
		[gridId],
	);

	const getScrollPosition = useCallback((): ScrollPosition | null => {
		if (typeof window === 'undefined') {
			return null;
		}

		const key = getGridStorageKey(gridId, 'scroll-position');
		const json = localStorage.getItem(key);
		return json ? (JSON.parse(json) as ScrollPosition) : null;
	}, [gridId]);

	const styleRef = disableGridAnimations();

	return {
		...baseOptions,
		onPaginationChanged: (params) => {
			baseOptions.onPaginationChanged?.(params);
			// Проверка, что grid уже прорисовался, чтобы не перезаписать состояние раньше времени
			if (!gridReadyRef.current) return;
			saveGridSettings(params.api);
			setPage(params.api.paginationGetCurrentPage());
			setPageCount(params.api.paginationGetTotalPages());
		},
		onSelectionChanged: (params) => {
			baseOptions.onSelectionChanged?.(params);
			// Проверка, что grid уже прорисовался, чтобы не перезаписать состояние раньше времени
			if (!gridReadyRef.current) return;
			setSelectedRows(params.api.getSelectedRows());
		},
		onDragStopped: (params) => {
			saveGridSettings(params.api);
			baseOptions.onDragStopped?.(params);
		},
		onFilterChanged: (params) => {
			saveGridSettings(params.api);
			baseOptions.onFilterChanged?.(params);
		},
		onSortChanged: (params) => {
			saveGridSettings(params.api);
			baseOptions.onSortChanged?.(params);
		},
		onColumnResized: (params) => {
			saveGridSettings(params.api);
			baseOptions.onColumnResized?.(params);
		},
		onFirstDataRendered: (params) => {
			gridReadyRef.current = true;

			const storedSettings = getGridSettings(gridId);
			if (storedSettings) {
				params.api.setFilterModel(storedSettings.filterState);
				params.api.paginationGoToPage(storedSettings.pagination.currentPage);
				setPageSize(storedSettings.pagination.pageSize);
				setPageCount(params.api.paginationGetTotalPages());
				setPage(storedSettings.pagination.currentPage);
			}

			const storedScroll = getScrollPosition();
			if (storedScroll) {
				// params.api.ensureIndexVisible(storedScroll.topIndex, 'top');
				if (storedScroll.leftColumn) {
					params.api.ensureColumnVisible(storedScroll.leftColumn, 'start');
				}
			}

			baseOptions.onFirstDataRendered?.(params);
		},
		onGridReady: (params) => {
			const storedSettings = getGridSettings(gridId);
			if (storedSettings) {
				params.api.applyColumnState({
					state: storedSettings.columnState,
					applyOrder: true,
				});
				params.api.setColumnGroupState(storedSettings.groupState);
			}
			if (styleRef) {
				enableGridAnimations(styleRef);
			}

			baseOptions.onGridReady?.(params);
		},
		onBodyScrollEnd: (event) => {
			saveGridPosition(event);
			baseOptions.onBodyScrollEnd?.(event);
		},
	};
}

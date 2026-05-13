import type { ButtonView, DropdownMenuItem } from '@gravity-ui/uikit';
import type { ColDef, ColGroupDef } from 'ag-grid-community';

export type Column<T> = ColDef<T> | ColGroupDef<T>;

export type Actions<T> = (
	row: T,
) => (DropdownMenuItem<T> | DropdownMenuItem<T>[])[];

export type BulkActions<TData> = (selectedRows: TData[]) => {
	id: string;
	text: string;
	action: () => void;
	view?: ButtonView;
	hidden?: boolean;
}[];

export type { CustomFilterProps } from 'ag-grid-react';

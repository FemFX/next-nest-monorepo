import { BooleanColumn, DateColumn } from '@manage-easy/data-table';

export const defaultArchivedColumn = {
	field: 'isArchived' as const,
	headerName: 'В архиве?',
	// width: 140,
	cellRenderer: BooleanColumn,
};

export const defaultMetaColumns = [
	{
		field: 'id' as const,
		headerName: 'ID',
		width: 80,
	},
	{
		field: 'createdAt' as const,
		headerName: 'Создан',
		cellRenderer: DateColumn,
		filter: 'agDateColumnFilter',
		width: 120,
	},
	{
		field: 'updatedAt' as const,
		headerName: 'Обновлен',
		cellRenderer: DateColumn,
		filter: 'agDateColumnFilter',
		width: 130,
	},
];

'use client';

import { DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { DateColumn } from '@manage-easy/data-table';
import { useGetTrashObjects } from '@manage-easy/sdk/hooks/storage';
import type { StorageObjectEntity } from '@manage-easy/sdk/types';
import { formatFileSize } from '@manage-easy/utils';

import { StorageObjectTitle } from '@/app-configuration/data-table-columns/storage-item-title';
import { getFileTypeName } from '@/app/(authenticated)/storage/_components/utils/mime-type';

export function TrashDataTable() {
	const { data, isLoading } = useGetTrashObjects();

	return (
		<DataTable
			gridId="trash-storabe-objects"
			data={data ?? []}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			columns={[
				{
					field: 'originalFilename',
					headerName: 'Название',
					cellRenderer: StorageObjectTitle,
					minWidth: 500,
				},
				{
					colId: 'type',
					headerName: 'Тип',
					valueGetter: ({
						data,
					}: {
						data: StorageObjectEntity | undefined;
					}) => {
						if (!data) {
							return EmptyColumnSymbol;
						}
						return getFileTypeName(data.mimeType);
					},
					// width: 250,
				},
				{
					field: 'size',
					headerName: 'Размер',
					cellRenderer: ({
						data,
					}: {
						data: StorageObjectEntity | undefined;
					}) =>
						data
							? formatFileSize(BigInt(data.size), true, 2)
							: EmptyColumnSymbol,
					// width: 120,
				},
				{
					field: 'uploadedAt',
					headerName: 'Загружен',
					cellRenderer: DateColumn,
					// width: 130,
				},
			]}
		/>
	);
}

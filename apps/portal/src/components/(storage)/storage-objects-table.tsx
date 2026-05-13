import { Xmark } from '@gravity-ui/icons';
import { Button, Icon, Table, Tooltip } from '@gravity-ui/uikit';
import type { StorageObjectEntity } from '@manage-easy/sdk/types';
import { formatFileSize } from '@manage-easy/utils';

import { AssetIcon } from '@/components/(storage)/file-card';
import { fileTypeMapper, mimeTypeToFileType } from '@/lib/file-type';

function LocalFileNameColumn({
	mimeType,
	originalFilename,
}: StorageObjectEntity) {
	return (
		<div className="flex items-center gap-[8px]">
			<AssetIcon size="xs" type={mimeTypeToFileType(mimeType)} />
			<span className="max-w-[400px] truncate" title={originalFilename}>
				{originalFilename}
			</span>
		</div>
	);
}

export function StorageObjectsTable({
	data,
	onDelete,
	className,
}: {
	data: StorageObjectEntity[];
	onDelete: (object: StorageObjectEntity) => void;
	className?: string;
}) {
	return (
		<Table
			className={className}
			data={data}
			columns={[
				{
					width: '60%',
					id: 'name',
					name: 'Название',
					template: LocalFileNameColumn,
				},
				{
					width: '20%',
					id: 'type',
					name: 'Тип',
					template: ({ mimeType }) =>
						fileTypeMapper[mimeTypeToFileType(mimeType)],
				},
				{
					width: '15%',
					id: 'size',
					name: 'Размер',
					template: ({ size }) => formatFileSize(BigInt(size), true, 2),
				},
				{
					width: '5%',
					id: 'actions',
					name: '',
					template: (object) => (
						<FileActionsColumn
							onDelete={() => {
								onDelete(object);
							}}
						/>
					),
				},
			]}
		/>
	);
}

function FileActionsColumn({ onDelete }: { onDelete: () => void }) {
	return (
		<Tooltip closeDelay={0} content="Удалить" openDelay={0}>
			<Button view="flat" onClick={onDelete}>
				<Icon data={Xmark} />
			</Button>
		</Tooltip>
	);
}

import {
	File,
	FileLetterW,
	FileQuestion,
	FileZipper,
	Folder,
	LayoutHeaderCells,
	Picture,
	Video,
} from '@gravity-ui/icons';
import { Icon, type IconData, Text } from '@gravity-ui/uikit';
import type { StorageObjectEntity } from '@manage-easy/sdk/types';

import { FileType, mimeTypeToFileType } from '@/lib/file-type';

const fileTypeToIcon: Record<'folder' | FileType, IconData> = {
	[FileType.Text]: FileLetterW,
	[FileType.Image]: Picture,
	[FileType.Spreadsheet]: LayoutHeaderCells,
	[FileType.Archive]: FileZipper,
	[FileType.Audio]: File,
	[FileType.Video]: Video,
	[FileType.Unknown]: FileQuestion,
	folder: Folder,
};

export function StorageItemTitle({
	data,
}: { data: { title: string; type: 'folder' | FileType } }) {
	return (
		<div className="flex items-center gap-[8px]">
			{data.type === 'folder' ? (
				<svg viewBox="0 0 48 48" height="20px" width="20px">
					<path
						fill="#FFA000"
						d="M40,12H22l-4-4H8c-2.2,0-4,1.8-4,4v8h40v-4C44,13.8,42.2,12,40,12z"
					/>
					<path
						fill="#FFCA28"
						d="M40,12H8c-2.2,0-4,1.8-4,4v20c0,2.2,1.8,4,4,4h32c2.2,0,4-1.8,4-4V16C44,13.8,42.2,12,40,12z"
					/>
				</svg>
			) : (
				<Icon className="text-black/50!" data={fileTypeToIcon[data.type]} />
			)}
			<Text>{data.title}</Text>
		</div>
	);
}

export function StorageObjectTitle({ data }: { data: StorageObjectEntity }) {
	return (
		<div className="flex items-center gap-[8px]">
			<Icon
				className="text-black/50!"
				data={fileTypeToIcon[mimeTypeToFileType(data.mimeType)]}
			/>
			<Text>
				{data.originalFilename}.{data.extension}
			</Text>
		</div>
	);
}

export enum FileType {
	Text = 'Text',
	Spreadsheet = 'Spreadsheet',
	Archive = 'Archive',
	Image = 'Image',
	Audio = 'Audio',
	Video = 'Video',
	Unknown = 'Unknown',
}

export const fileTypeMapper: Record<FileType, string> = {
	[FileType.Text]: 'Текст',
	[FileType.Spreadsheet]: 'Таблица',
	[FileType.Archive]: 'Архив',
	[FileType.Image]: 'Изображение',
	[FileType.Audio]: 'Аудио',
	[FileType.Video]: 'Видео',
	[FileType.Unknown]: 'Неизвестный',
};
export function mimeTypeToFileType(mimeType: string): FileType {
	const mimeTypeMap: Record<string, FileType> = {
		'text/plain': FileType.Text,
		'text/html': FileType.Text,
		'text/css': FileType.Text,
		'text/javascript': FileType.Text,
		'text/xml': FileType.Text,
		'application/pdf': FileType.Text,
		'application/json': FileType.Text,
		'application/msword': FileType.Text,
		'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
			FileType.Text,
		'image/jpeg': FileType.Image,
		'image/png': FileType.Image,
		'image/gif': FileType.Image,
		'image/svg+xml': FileType.Image,
		'image/webp': FileType.Image,
		'application/vnd.ms-excel': FileType.Spreadsheet,
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
			FileType.Spreadsheet,
		'application/vnd.oasis.opendocument.spreadsheet': FileType.Spreadsheet,
		'application/zip': FileType.Archive,
		'application/x-rar-compressed': FileType.Archive,
		'application/x-7z-compressed': FileType.Archive,
		'application/x-tar': FileType.Archive,
		'audio/mpeg': FileType.Audio,
		'audio/ogg': FileType.Audio,
		'audio/wav': FileType.Audio,
		'audio/x-aac': FileType.Audio,
		'video/mp4': FileType.Video,
		'video/ogg': FileType.Video,
		'video/webm': FileType.Video,
		'video/x-matroska': FileType.Video,
		'application/octet-stream': FileType.Unknown,
		'application/x-msdownload': FileType.Unknown,
		'application/vnd.openxmlformats-officedocument.presentationml.presentation':
			FileType.Text,
		'application/vnd.oasis.opendocument.presentation': FileType.Text,
		'application/vnd.ms-powerpoint': FileType.Text,
	};

	return mimeTypeMap[mimeType] ?? FileType.Unknown;
}

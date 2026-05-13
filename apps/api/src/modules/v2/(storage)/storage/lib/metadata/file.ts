import { getImageMetadata } from './image';
import { getVideoMetadata } from './video';

export async function getFileMetadata(file: {
	mimetype: string;
	buffer: Buffer;
}) {
	if (file.mimetype.startsWith('image')) {
		return {
			image: await getImageMetadata(file.buffer),
		};
	}
	if (file.mimetype.startsWith('video')) {
		return {
			video: await getVideoMetadata(file.buffer),
		};
	}
	return {};
}

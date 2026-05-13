import * as fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createId as cuid } from '@paralleldrive/cuid2';
import ffmpeg from 'fluent-ffmpeg';
import sharp from 'sharp';

const width = 1024;
const height = 1024;

export function generateThumbnail(file: {
	mimetype: string;
	buffer: Buffer;
}): Promise<{
	buffer: Buffer;
	mimetype: string;
	size: number;
} | null> {
	if (file.mimetype.startsWith('image/'))
		return generatePhotoThumbnail(file.buffer);

	if (file.mimetype.startsWith('video/'))
		return generateVideoThumbnail(file.buffer);

	return Promise.resolve(null);
}

function generateVideoThumbnail(buffer: Buffer) {
	const tempInputPath = path.join(tmpdir(), `${cuid()}.mp4`);
	const tempOutputPath = path.join(tmpdir(), `${cuid()}.png`);

	fs.writeFileSync(tempInputPath, new Uint8Array(buffer));

	return new Promise<{
		buffer: Buffer;
		mimetype: string;
		size: number;
	}>((resolve, reject) => {
		ffmpeg(tempInputPath)
			.on('end', () => {
				const thumbnailBuffer = fs.readFileSync(tempOutputPath);

				fs.unlinkSync(tempInputPath);
				fs.unlinkSync(tempOutputPath);

				generatePhotoThumbnail(thumbnailBuffer).then(resolve);
			})
			.on('error', (err) => {
				fs.unlinkSync(tempInputPath);
				reject(err);
			})
			.screenshots({
				count: 1,
				filename: path.basename(tempOutputPath),
				folder: path.dirname(tempOutputPath),
				size: `${width}x${height}`,
			});
	});
}

async function generatePhotoThumbnail(buffer: Buffer) {
	const thumbnailBuffer = await sharp(buffer)
		.toFormat('webp', { lossless: true })
		.resize({ width, height, withoutEnlargement: true })
		.toBuffer();
	const size = Buffer.byteLength(thumbnailBuffer);

	return {
		buffer: thumbnailBuffer,
		mimetype: 'image/webp',
		size,
	};
}

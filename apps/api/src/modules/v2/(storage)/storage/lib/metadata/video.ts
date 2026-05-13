import { Readable } from 'node:stream';
import ffmpeg from 'fluent-ffmpeg';

export async function getVideoMetadata(
	fileBuffer: Buffer,
): Promise<PrismaJson.StorageObjectVideoMetadata> {
	const bufferStream = new Readable();
	bufferStream.push(fileBuffer);
	bufferStream.push(null);

	return new Promise((resolve, reject) => {
		const command = ffmpeg();
		command.input(bufferStream).ffprobe((err, data) => {
			if (err) {
				return reject(err);
			}

			const format = data.format.format_name;
			const duration = data.format.duration
				? data.format.duration * 1000
				: undefined; // в миллисекундах
			const bitrate = data.format.bit_rate;

			const videoStreams = data.streams
				.filter((s) => s.codec_type === 'video')
				.map((stream) => ({
					width: stream.width,
					height: stream.height,
					frameRate: stream.r_frame_rate
						? Number.parseFloat(stream.r_frame_rate.split('/')[0] as string) /
							Number.parseFloat(stream.r_frame_rate.split('/')[1] as string)
						: undefined,
					bitrate: stream.bit_rate
						? Number.parseInt(stream.bit_rate, 10)
						: undefined,
					codec: stream.codec_name,
				}));

			const audioStreams = data.streams
				.filter((s) => s.codec_type === 'audio')
				.map((stream) => ({
					bitrate: stream.bit_rate
						? Number.parseInt(stream.bit_rate, 10)
						: undefined,
					codec: stream.codec_name,
					sampleRate: stream.sample_rate,
					channels: stream.channels,
				}));

			resolve({
				format,
				duration,
				bitrate,
				videoStreams,
				audioStreams,
			});
		});
	});
}

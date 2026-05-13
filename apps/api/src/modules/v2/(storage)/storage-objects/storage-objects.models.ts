import { StorageObjectMetadata } from '@prisma/client';
import { t } from 'src/libs/typebox';
import { ImageColorMode } from 'src/providers/prisma/enums';

export const StorageObjectEntity = t.Object({
	id: t.String({ description: 'Идентификатор физического файла' }),
	hash: t.String({
		description: 'SHA256 хеш содержимого файла',
		example: 'e9f4e53c6e5827dd7054ba4a560bfc5ff9616781132e09f0f5398f75c4cce762',
	}),
	size: t.BigInt({ description: 'Размер файла в байтах (bigint)' }),
	extension: t.String({ description: 'Расширение файла', example: '.txt' }),
	originalFilename: t.String({
		description: 'Исходное имя файла из загруженного файла',
		example: 'example.txt',
	}),
	mimeType: t.String({
		description: 'MIME-тип файла',
		example: 'application/pdf',
	}),
	hasThumbnail: t.Boolean({ description: 'Есть миниатюра файла?' }),
	uploadedAt: t.Date({
		format: 'date-time',
		description: 'Дата и время загрузки физического файла',
	}),
});

export const GeoLocationEntity = t.Object({
	latitude: t.Optional(
		t.Number({
			description:
				'Широта местоположения, извлечённого из EXIF данных изображения',
		}),
	),
	longitude: t.Optional(
		t.Number({
			description:
				'Долгота местоположения, извлечённого из EXIF данных изображения',
		}),
	),
});

export const MimeTypeEntity = t.Object({
	mime: t.String({ description: 'Полный MIME-тип', example: 'image/jpeg' }),
	type: t.String({ description: 'Тип MIME-типа', example: 'image' }),
	subtype: t.String({ description: 'Подтип MIME-типа', example: 'jpeg' }),
});

export const ImageMetadataEntity = t.Object({
	colorMode: t.Reference<ImageColorMode>('ImageColorMode', {
		description: 'Цветовой режим изображения',
	}),
	format: t.Optional(
		t.String({ description: 'Формат изображения', example: 'JPEG' }),
	),
	sequence: t.Boolean({
		description:
			'Указывает, является ли файл последовательностью изображений (например, GIF)',
	}),
	height: t.Optional(
		t.Number({ description: 'Высота изображения в пикселях' }),
	),
	width: t.Optional(t.Number({ description: 'Ширина изображения в пикселях' })),
	orientation: t.Optional(
		t.Number({
			description: 'Ориентация изображения, извлечённая из EXIF данных',
		}),
	),
	geoLocation: t.Optional(GeoLocationEntity),
	datetimeOriginal: t.Optional(
		t.Date({
			format: 'date-time',
			description: 'Дата и время изображения (EXIF)',
		}),
	),
	dpi: t.Optional(
		t.Array(t.Number(), {
			description: 'Число точек на дюйм (DPI) для изображения',
		}),
	),
});

export const AudioStreamMetadataEntity = t.Object({
	bitrate: t.Optional(
		t.Number({ description: 'Bitrate аудио-потока в битах в секунду (бит/с)' }),
	),
	codec: t.Optional(
		t.String({ description: 'Codec аудио-потока', example: 'aac' }),
	),
	sampleRate: t.Optional(
		t.Number({
			description: 'Частота дискретизации аудио-потока в герцах (Гц)',
		}),
	),
	channels: t.Optional(
		t.Number({
			description:
				'Количество звуковых каналов в аудио-потоке (например, стерео — 2 канала)',
		}),
	),
});

export const VideoStreamMetadataEntity = t.Object({
	height: t.Optional(
		t.Number({ description: 'Высота видео-потока в пикселях' }),
	),
	width: t.Optional(
		t.Number({ description: 'Ширина видео-потока в пикселях' }),
	),
	frameRate: t.Optional(
		t.Number({
			description: 'Частота кадров видео-потока в кадрах в секунду (FPS)',
		}),
	),
	bitrate: t.Optional(
		t.Number({ description: 'Bitrate видео-потока в битах в секунду (бит/с)' }),
	),
	codec: t.Optional(t.String({ description: 'Codec', example: 'h264' })),
});

export const VideoMetadataEntity = t.Object({
	format: t.Optional(
		t.String({ description: 'Формат видео-файла', example: 'MP4' }),
	),
	duration: t.Optional(
		t.Number({ description: 'Продолжительность видео в миллисекундах' }),
	),
	bitrate: t.Optional(
		t.Number({
			description: 'Общий bitrate видео-потока в битах в секунду (бит/с)',
		}),
	),
	audioStreams: t.Array(AudioStreamMetadataEntity, {
		description: 'Массив данных о каждом аудио-потоке в видео-файле',
	}),
	videoStreams: t.Optional(
		t.Array(VideoStreamMetadataEntity, {
			description: 'Массив данных о каждом видео-потоке в видео-файле',
		}),
	),
});

export const StorageObjectMetadataEntity = t.Object({
	mimeType: MimeTypeEntity,
	image: t.Nullable(ImageMetadataEntity),
	video: t.Nullable(VideoMetadataEntity),
	metadata: t.Optional(t.Any({ description: 'Дополнительные метаданные' })),
});

function mapStorageObjectMetadata(
	props: StorageObjectMetadata & { mimeType: string },
): typeof StorageObjectMetadataEntity.static {
	return {
		mimeType: {
			type: props.mimeType.split('/')[0] as string,
			subtype: props.mimeType.split('/')[1] as string,
			mime: props.mimeType,
		},
		image: props.image,
		video: props.video,
	};
}

import exifReader from 'exif-reader';
import sharp from 'sharp';
import { ImageColorMode } from 'src/providers/prisma/enums';

export async function getImageMetadata(
	buffer: Buffer,
): Promise<PrismaJson.StorageObjectImageMetadata> {
	const imageMetadata = await sharp(buffer).metadata();

	const exif = imageMetadata.exif ? extractExif(imageMetadata.exif) : {};

	let colorMode: ImageColorMode;
	if (imageMetadata.space === 'srgb') {
		colorMode = imageMetadata.hasAlpha
			? ImageColorMode.RGBA
			: ImageColorMode.RGB;
	} else if (imageMetadata.space === 'cmyk') {
		colorMode = ImageColorMode.CMYK;
	} else {
		colorMode =
			ImageColorMode[
				imageMetadata.space?.toUpperCase() as keyof typeof ImageColorMode
			] || ImageColorMode.RGB;
	}

	return {
		format: imageMetadata.format,
		colorMode,
		width: imageMetadata.width,
		height: imageMetadata.height,
		sequence: !!imageMetadata.pages && imageMetadata.pages > 1,
		dpi: imageMetadata.density
			? [imageMetadata.density, imageMetadata.density]
			: undefined,
		orientation: imageMetadata.orientation,
		geoLocation: exif.geoLocation,
		datetimeOriginal: exif.datetimeOriginal,
	};
}

function extractExif(exifBuffer: Buffer): {
	orientation?: number;
	geoLocation?: {
		latitude?: number;
		longitude?: number;
	};
	datetimeOriginal?: Date;
} {
	const exifData = exifReader(exifBuffer);

	let geoLocation:
		| {
				latitude?: number;
				longitude?: number;
		  }
		| undefined;
	if (exifData?.GPSInfo) {
		geoLocation = {
			latitude: exifData.GPSInfo.GPSLatitude
				? convertDMSToDD(
						exifData.GPSInfo.GPSLatitude,
						exifData.GPSInfo.GPSLatitudeRef === 'S' ? -1 : 1,
					)
				: undefined,
			longitude: exifData.GPSInfo.GPSLongitude
				? convertDMSToDD(
						exifData.GPSInfo.GPSLongitude,
						exifData.GPSInfo.GPSLongitudeRef === 'W' ? -1 : 1,
					)
				: undefined,
		};
	}

	const datetimeOriginal = exifData.Photo?.DateTimeOriginal
		? new Date(exifData.Photo?.DateTimeOriginal)
		: undefined;

	return {
		orientation: exifData.Image?.Orientation,
		geoLocation,
		datetimeOriginal,
	};
}

function convertDMSToDD(dms: number[], hemisphere: number): number {
	const degrees = dms[0] as number;
	const minutes = dms[1] as number;
	const seconds = dms[2] as number;
	const dd = degrees + minutes / 60 + seconds / 3600;
	return dd * hemisphere;
}

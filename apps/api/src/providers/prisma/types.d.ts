import { Difference } from '@manage-easy/aggregate-changes';
import { BrowserType, DeviceType } from '@manage-easy/user-agent';
import { OAuthProvider } from 'prisma';
import { YandexProfile } from '../../../modules/v1/auth/oauth/yandex/types';
import { ImageColorMode } from './enums';

declare global {
	namespace PrismaJson {
		type StorageObjectImageMetadata = {
			// Image color mode.
			colorMode: ImageColorMode;
			// Image format.
			format?: string;
			// Set to true if a file contains a sequence of images (GIF for example).
			sequence: boolean;
			// Image height in pixels.
			height?: number;
			// Image width in pixels.
			width?: number;
			// Image orientation from EXIF.
			orientation?: number;
			// Geolocation of image from EXIF.
			geoLocation?: {
				// Location latitude.
				latitude?: number;
				// Location longitude.
				longitude?: number;
			};
			// Image date and time from EXIF.
			// Please be aware that this data is not always formatted and displayed exactly as it appears in the EXIF.
			datetimeOriginal?: Date;
			// Image DPI for two dimensions.
			dpi?: [number, number];
		};

		type StorageObjectVideoMetadata = {
			// Video file's format.
			format?: string;
			// Video file's duration in milliseconds.
			duration?: number;
			// Video file's bitrate.
			bitrate?: number;
			// Audio stream's metadata.
			audioStreams: {
				// Audio stream's bitrate.
				bitrate?: number;
				// Audio stream's codec.
				codec?: string;
				// Audio stream's sample rate.
				sampleRate?: number;
				// Audio stream's number of channels.
				channels?: number;
			}[];
			// Video stream's metadata.
			videoStreams: {
				// Video stream's image height.
				height?: number;
				// Video stream's image width.
				width?: number;
				// Video stream's frame rate.
				frameRate?: number;
				// Video stream's bitrate.
				bitrate?: number;
				// Video stream's codec.
				codec?: string;
			}[];
		};

		// Information about file content.
		// MIME type.
		// mimeType?: {
		// 	// Full MIME type.
		// 	mime: string;
		// 	// Type of MIME type.
		// 	type: string;
		// 	// Subtype of MIME type.
		// 	subtype: string;
		// };

		type YandexAccount = YandexProfile & {
			'@type': OAuthProvider.Yandex;
		};

		type OAuthAccountPayload = YandexAccount;

		type AuditTrailChange = Difference;

		type RegularPaymentRepeatDaily = {
			// Режим
			mode: 'daily';
		};
		type RegularPaymentRepeatWeekly = {
			// Режим
			mode: 'weekly';
			// В какие дни повторять
			weekdays: number[];
		};
		type RegularPaymentRepeatMonthly = {
			// Режим
			mode: 'monthly';
			// День месяца в который нужно создать платеж
			day: number;
		};
		type RegularPaymentRepeatAnnually = {
			// Режим
			mode: 'annually';
			// Месяц года в который нужно создать платеж
			month: number;
			// День года в который нужно создать платеж
			day: number;
		};

		type RegularPaymentRepeat = {
			// Время, в которое нужно создать платеж формата HH:MM
			time: string;
		} & (
			| RegularPaymentRepeatDaily
			| RegularPaymentRepeatWeekly
			| RegularPaymentRepeatMonthly
			| RegularPaymentRepeatAnnually
		) &
			(
				| {
						// Завершить после
						endAfterMode: 'date';
						// Завершить после даты
						endAfterDate: Date;
				  }
				| {
						// Завершить после
						endAfterMode: 'occurrences';
						// Завершить после количества повторений
						endAfterOccurrences: number;
				  }
				| {
						// Завершить после
						endAfterMode: 'none';
				  }
			);

		type UserAgentDetails = {
			browser?: {
				name?: string;
				version?: string;
				major?: string;
				type?: BrowserType;
			};
			device?: {
				model?: string;
				type?: DeviceType;
				vendor?: string;
			};
			engine?: {
				name?: string;
				version?: string;
			};
			os?: {
				name?: string;
				version?: string;
			};
			cpu?: {
				architecture?: string;
			};
		};
	}
}

import type { IBrowser, ICPU, IDevice, IEngine } from 'ua-parser-js';

export type DeviceType = IDevice['type'];
export type CPIArchitecture = ICPU['architecture'];
export type EngineType = IEngine['name'];
export type BrowserType = IBrowser['type'];
export type PlatformType = 'browser' | 'ios' | 'android';

export interface UserAgent {
	ua: string;

	ip: string;

	city: string;
	country: string;

	isBot: boolean;
	isAppleSilicon: boolean;
	isChromiumBased: boolean;
	isFrozen: boolean;

	platform: PlatformType;

	browser?: {
		name?: string;
		version?: string;
		major?: string;
		type?: BrowserType;
	};

	device: {
		isMobile: boolean;
		isTablet: boolean;
		isAndroid: boolean;
		isIOS: boolean;

		model?: string;
		type?: DeviceType;
		vendor?: string;
	};

	engine?: {
		name?: EngineType;
		version?: string;
	};

	os?: {
		name?: string;
		version?: string;
	};

	cpu?: {
		architecture?: CPIArchitecture;
	};
}

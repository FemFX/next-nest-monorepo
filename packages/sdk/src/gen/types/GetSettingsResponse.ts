import type { ConfigurationKey } from './ConfigurationKey';

export type GetSettingsResponse = {
	/**
	 * @type string
	 */
	key: ConfigurationKey;
	/**
	 * @description Значение
	 * @type string
	 */
	value: string;
}[];

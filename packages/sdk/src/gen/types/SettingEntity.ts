import type { ConfigurationKey } from './ConfigurationKey';

export type SettingEntity = {
	/**
	 * @type string
	 */
	key: ConfigurationKey;
	/**
	 * @description Значение
	 * @type string
	 */
	value: string;
};

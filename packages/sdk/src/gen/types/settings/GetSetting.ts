import type { ConfigurationKey } from '../ConfigurationKey';
import type { SettingEntity } from '../SettingEntity';

export type GetSettingPathParams = {
	/**
	 * @type string
	 */
	key: ConfigurationKey;
};
export type GetSetting200 = SettingEntity;
export type GetSettingQueryResponse = SettingEntity;
export type GetSettingQuery = {
	Response: GetSettingQueryResponse;
	PathParams: GetSettingPathParams;
};

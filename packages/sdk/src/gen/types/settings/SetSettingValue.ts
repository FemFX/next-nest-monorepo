import type { ConfigurationKey } from '../ConfigurationKey';
import type { SetSettingValueDto } from '../SetSettingValueDto';
import type { SettingEntity } from '../SettingEntity';

export type SetSettingValuePathParams = {
	/**
	 * @type string
	 */
	key: ConfigurationKey;
};
export type SetSettingValue200 = SettingEntity;
export type SetSettingValueMutationRequest = SetSettingValueDto;
export type SetSettingValueMutationResponse = SettingEntity;
export type SetSettingValueMutation = {
	Response: SetSettingValueMutationResponse;
	Request: SetSettingValueMutationRequest;
	PathParams: SetSettingValuePathParams;
};

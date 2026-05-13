import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SetSettingValueMutationRequest,
	SetSettingValueMutationResponse,
	SetSettingValuePathParams,
} from '../../../types/settings/SetSettingValue';

/**
 * @summary Установить значение
 * @link /api/settings/:key
 */
export async function setSettingValue(
	key: SetSettingValuePathParams['key'],
	data?: SetSettingValueMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SetSettingValueMutationResponse>> {
	const res = await client<
		SetSettingValueMutationResponse,
		SetSettingValueMutationRequest
	>({ method: 'put', url: `/api/settings/${key}`, data, ...options });
	return res;
}

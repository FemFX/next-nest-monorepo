import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSettingPathParams,
	GetSettingQueryResponse,
} from '../../../types/settings/GetSetting';

/**
 * @summary Найти
 * @link /api/settings/:key
 */
export async function getSetting(
	key: GetSettingPathParams['key'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSettingQueryResponse>> {
	const res = await client<GetSettingQueryResponse>({
		method: 'get',
		url: `/api/settings/${key}`,
		...options,
	});
	return res;
}

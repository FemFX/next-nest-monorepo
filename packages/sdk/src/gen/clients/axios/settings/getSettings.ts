import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetSettingsQueryResponse } from '../../../types/settings/GetSettings';

/**
 * @summary Список
 * @link /api/settings
 */
export async function getSettings(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSettingsQueryResponse>> {
	const res = await client<GetSettingsQueryResponse>({
		method: 'get',
		url: '/api/settings',
		...options,
	});
	return res;
}

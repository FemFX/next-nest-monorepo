import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetNotificationsQueryResponse } from '../../../types/notifications/GetNotifications';

/**
 * @summary Список
 * @link /api/notifications
 */
export async function getNotifications(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetNotificationsQueryResponse>> {
	const res = await client<GetNotificationsQueryResponse>({
		method: 'get',
		url: '/api/notifications',
		...options,
	});
	return res;
}

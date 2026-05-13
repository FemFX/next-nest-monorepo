import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { HasUnreadNotificationsQueryResponse } from '../../../types/notifications/HasUnreadNotifications';

/**
 * @summary Есть непрочитанные?
 * @link /api/notifications/has-unread
 */
export async function hasUnreadNotifications(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<HasUnreadNotificationsQueryResponse>> {
	const res = await client<HasUnreadNotificationsQueryResponse>({
		method: 'get',
		url: '/api/notifications/has-unread',
		...options,
	});
	return res;
}

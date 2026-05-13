import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { ArchiveAllNotificationsMutationResponse } from '../../../types/notifications/ArchiveAllNotifications';

/**
 * @summary Архивировать все
 * @link /api/notifications/archive-all
 */
export async function archiveAllNotifications(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ArchiveAllNotificationsMutationResponse>> {
	const res = await client<ArchiveAllNotificationsMutationResponse>({
		method: 'post',
		url: '/api/notifications/archive-all',
		...options,
	});
	return res;
}

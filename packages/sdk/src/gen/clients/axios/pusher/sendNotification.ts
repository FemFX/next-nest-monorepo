import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { SendNotificationMutationResponse } from '../../../types/pusher/SendNotification';

/**
 * @link /api/pusher/notifications/send
 */
export async function sendNotification(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SendNotificationMutationResponse>> {
	const res = await client<SendNotificationMutationResponse>({
		method: 'post',
		url: '/api/pusher/notifications/send',
		...options,
	});
	return res;
}

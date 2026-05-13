import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { SendPushMutationResponse } from '../../../types/telegramNotifications/SendPush';

/**
 * @link /api/telegram-notifications/push
 */
export async function sendPush(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SendPushMutationResponse>> {
	const res = await client<SendPushMutationResponse>({
		method: 'post',
		url: '/api/telegram-notifications/push',
		...options,
	});
	return res;
}

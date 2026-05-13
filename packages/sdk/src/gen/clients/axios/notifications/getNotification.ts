import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetNotificationPathParams,
	GetNotificationQueryResponse,
} from '../../../types/notifications/GetNotification';

/**
 * @summary Найти
 * @link /api/notifications/:id
 */
export async function getNotification(
	id: GetNotificationPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetNotificationQueryResponse>> {
	const res = await client<GetNotificationQueryResponse>({
		method: 'get',
		url: `/api/notifications/${id}`,
		...options,
	});
	return res;
}

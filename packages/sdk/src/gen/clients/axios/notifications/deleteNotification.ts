import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteNotificationMutationResponse,
	DeleteNotificationPathParams,
} from '../../../types/notifications/DeleteNotification';

/**
 * @summary Удалить
 * @link /api/notifications/:id
 */
export async function deleteNotification(
	id: DeleteNotificationPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteNotificationMutationResponse>> {
	const res = await client<DeleteNotificationMutationResponse>({
		method: 'delete',
		url: `/api/notifications/${id}`,
		...options,
	});
	return res;
}

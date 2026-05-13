import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateNotificationMutationRequest,
	UpdateNotificationMutationResponse,
	UpdateNotificationPathParams,
} from '../../../types/notifications/UpdateNotification';

/**
 * @summary Обновить
 * @link /api/notifications/:id
 */
export async function updateNotification(
	id: UpdateNotificationPathParams['id'],
	data?: UpdateNotificationMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateNotificationMutationResponse>> {
	const res = await client<
		UpdateNotificationMutationResponse,
		UpdateNotificationMutationRequest
	>({ method: 'patch', url: `/api/notifications/${id}`, data, ...options });
	return res;
}

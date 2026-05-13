import type { NotificationEntity } from '../NotificationEntity';

export type DeleteNotificationPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteNotification200 = NotificationEntity;
export type DeleteNotificationMutationResponse = NotificationEntity;
export type DeleteNotificationMutation = {
	Response: DeleteNotificationMutationResponse;
	PathParams: DeleteNotificationPathParams;
};

import type { NotificationEntity } from '../NotificationEntity';

export type GetNotificationPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetNotification200 = NotificationEntity;
export type GetNotificationQueryResponse = NotificationEntity;
export type GetNotificationQuery = {
	Response: GetNotificationQueryResponse;
	PathParams: GetNotificationPathParams;
};

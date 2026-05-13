import type { NotificationEntity } from '../NotificationEntity';
import type { UpdateNotificationDto } from '../UpdateNotificationDto';

export type UpdateNotificationPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateNotification200 = NotificationEntity;
export type UpdateNotificationMutationRequest = UpdateNotificationDto;
export type UpdateNotificationMutationResponse = NotificationEntity;
export type UpdateNotificationMutation = {
	Response: UpdateNotificationMutationResponse;
	Request: UpdateNotificationMutationRequest;
	PathParams: UpdateNotificationPathParams;
};

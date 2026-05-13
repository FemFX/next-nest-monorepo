export type UpdateNotificationDto = {
	/**
	 * @description Прочитано?
	 * @type boolean | undefined
	 */
	isRead?: boolean;
	/**
	 * @description Архивировано?
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};

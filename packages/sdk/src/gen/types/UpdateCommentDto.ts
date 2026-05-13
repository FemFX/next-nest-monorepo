export type UpdateCommentDto = {
	/**
	 * @description Закреплен ли комментарий
	 * @type boolean | undefined
	 */
	isPinned?: boolean;
	text?: string | null;
};

import type { CommentableEntity } from './CommentableEntity';

export type CreateCommentDto = {
	/**
	 * @type string
	 */
	entityType: CommentableEntity;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	entityId: number;
	/**
	 * @description Закреплен ли комментарий
	 * @type boolean | undefined
	 */
	isPinned?: boolean;
	text?: string | null;
	/**
	 * @type array | undefined
	 */
	attachments?: {
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Id объекта в хранилище
		 * @type string
		 */
		objectId: string;
	}[];
	parentId?: number | null;
};

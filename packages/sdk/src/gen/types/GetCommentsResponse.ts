import type { AttachmentableEntity } from './AttachmentableEntity';
import type { CommentableEntity } from './CommentableEntity';
import type { RecursiveCommentEntity } from './RecursiveCommentEntity';
import type { UserEntity } from './UserEntity';

export type GetCommentsResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	createdAt: Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	updatedAt: Date;
	/**
	 * @description Закреплен ли комментарий
	 * @type boolean
	 */
	isPinned: boolean;
	text: string | null;
	/**
	 * @description Вложения
	 * @type array
	 */
	attachments: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		id: number;
		/**
		 * @description Дата создания
		 * @type string, date-time
		 */
		createdAt: Date;
		/**
		 * @description Дата последнего обновления
		 * @type string, date-time
		 */
		updatedAt: Date;
		/**
		 * @description Сортировка
		 * @type number
		 */
		order: number;
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @type object
		 */
		object: {
			/**
			 * @description Идентификатор физического файла
			 * @type string
			 */
			id: string;
			/**
			 * @description SHA256 хеш содержимого файла
			 * @type string
			 */
			hash: string;
			size: string | number;
			/**
			 * @description Расширение файла
			 * @type string
			 */
			extension: string;
			/**
			 * @description Исходное имя файла из загруженного файла
			 * @type string
			 */
			originalFilename: string;
			/**
			 * @description MIME-тип файла
			 * @type string
			 */
			mimeType: string;
			/**
			 * @description Есть миниатюра файла?
			 * @type boolean
			 */
			hasThumbnail: boolean;
			/**
			 * @description Дата и время загрузки физического файла
			 * @type unknown, date-time
			 */
			uploadedAt: Date | Date | number | Date;
		};
		ownerId?: number | null;
		/**
		 * @type string | undefined
		 */
		entityType?: AttachmentableEntity;
		/**
		 * @description Уникальный идентификатор
		 * @type number | undefined
		 */
		entityId?: number;
	}[];
	parentId: number | null;
	user: UserEntity | null;
	entityType: CommentableEntity | null;
	entityId: number | null;
	/**
	 * @type array
	 */
	comments: RecursiveCommentEntity[];
}[];

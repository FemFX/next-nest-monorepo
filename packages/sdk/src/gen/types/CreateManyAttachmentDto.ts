import type { AttachmentableEntity } from './AttachmentableEntity';

export type CreateManyAttachmentDto = {
	/**
	 * @type string
	 */
	entityType: AttachmentableEntity;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	entityId: number;
	/**
	 * @description Массив вложений
	 * @type array
	 */
	data: {
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @type string
		 */
		entityType: AttachmentableEntity;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		entityId: number;
		/**
		 * @description Id объекта в хранилище
		 * @type string
		 */
		objectId: string;
	}[];
};

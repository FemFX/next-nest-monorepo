import type { Priority } from './Priority';
import type { TaskStatus } from './TaskStatus';
import type { TaskableEntity } from './TaskableEntity';

export type CreateTaskDto = {
	coverId?: string | null;
	parentId?: number | null;
	/**
	 * @type string | undefined
	 */
	status?: TaskStatus;
	/**
	 * @type string | undefined
	 */
	priority?: Priority;
	description?: string | null;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	assigneeId?: number;
	/**
	 * @type array | undefined
	 */
	coAssigneeIds?: number[];
	/**
	 * @type array | undefined
	 */
	observerIds?: number[];
	dueDate?: (Date | Date | number | Date) | null;
	/**
	 * @type array | undefined
	 */
	entities?: {
		/**
		 * @type string
		 */
		entityType: TaskableEntity;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		entityId: number;
		/**
		 * @description Сортировка
		 * @type number | undefined
		 */
		order?: number;
	}[];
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
	/**
	 * @type array | undefined
	 */
	checklists?: {
		/**
		 * @description Название контрольного списка
		 * @type string
		 */
		title: string;
		/**
		 * @description Список пунктов контрольного списка
		 * @type array | undefined
		 */
		items?: {
			/**
			 * @description Название пункта контрольного списка
			 * @type string
			 */
			title: string;
			/**
			 * @description Статус выполнения пункта
			 * @type boolean | undefined
			 */
			isChecked?: boolean;
		}[];
	}[];
	/**
	 * @description Сортировка
	 * @type number | undefined
	 */
	order?: number;
};

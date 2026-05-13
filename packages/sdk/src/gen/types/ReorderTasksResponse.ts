import type { Priority } from './Priority';
import type { TaskMemberRole } from './TaskMemberRole';
import type { TaskStatus } from './TaskStatus';
import type { UserEntity } from './UserEntity';

export type ReorderTasksResponse = {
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
	coverId?: string | null;
	/**
	 * @type string
	 */
	status: TaskStatus;
	/**
	 * @type string
	 */
	priority: Priority;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	description?: string | null;
	parentId?: number | null;
	/**
	 * @type object | undefined
	 */
	assignee?: {
		/**
		 * @type string
		 */
		role: TaskMemberRole;
		/**
		 * @description Уникальный идентификатор задачи
		 * @type number
		 */
		taskId: number;
		/**
		 * @description Уникальный идентификатор пользователя
		 * @type number
		 */
		userId: number;
		/**
		 * @description Дата присоединения
		 * @type unknown, date-time
		 */
		assignedAt: Date | Date | number | Date;
		/**
		 * @description Дата последнего обновления
		 * @type unknown, date-time
		 */
		updatedAt: Date | Date | number | Date;
	};
	/**
	 * @type object | undefined
	 */
	creator?: {
		/**
		 * @type string
		 */
		role: TaskMemberRole;
		/**
		 * @description Уникальный идентификатор задачи
		 * @type number
		 */
		taskId: number;
		/**
		 * @description Уникальный идентификатор пользователя
		 * @type number
		 */
		userId: number;
		/**
		 * @description Дата присоединения
		 * @type unknown, date-time
		 */
		assignedAt: Date | Date | number | Date;
		/**
		 * @description Дата последнего обновления
		 * @type unknown, date-time
		 */
		updatedAt: Date | Date | number | Date;
	};
	/**
	 * @description Участники
	 * @type array
	 */
	coAssignees: {
		/**
		 * @type string
		 */
		role: TaskMemberRole;
		/**
		 * @description Уникальный идентификатор задачи
		 * @type number
		 */
		taskId: number;
		/**
		 * @description Уникальный идентификатор пользователя
		 * @type number
		 */
		userId: number;
		/**
		 * @description Дата присоединения
		 * @type unknown, date-time
		 */
		assignedAt: Date | Date | number | Date;
		/**
		 * @description Дата последнего обновления
		 * @type unknown, date-time
		 */
		updatedAt: Date | Date | number | Date;
	}[];
	/**
	 * @description Участники
	 * @type array
	 */
	observers: {
		/**
		 * @type string
		 */
		role: TaskMemberRole;
		/**
		 * @description Уникальный идентификатор задачи
		 * @type number
		 */
		taskId: number;
		/**
		 * @description Уникальный идентификатор пользователя
		 * @type number
		 */
		userId: number;
		/**
		 * @description Дата присоединения
		 * @type unknown, date-time
		 */
		assignedAt: Date | Date | number | Date;
		/**
		 * @description Дата последнего обновления
		 * @type unknown, date-time
		 */
		updatedAt: Date | Date | number | Date;
	}[];
	/**
	 * @type array
	 */
	checklists: {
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
		 * @description Название контрольного списка
		 * @type string
		 */
		title: string;
		/**
		 * @description Список пунктов контрольного списка
		 * @type array
		 */
		items: {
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
			 * @description Название пункта контрольного списка
			 * @type string
			 */
			title: string;
			/**
			 * @description Статус выполнения пункта
			 * @type boolean
			 */
			isChecked: boolean;
			/**
			 * @description Идентификатор контрольного списка, к которому принадлежит пункт
			 * @type number
			 */
			checklistId: number;
		}[];
		/**
		 * @description Идентификатор задачи, к которой привязан контрольный список
		 * @type number
		 */
		taskId: number;
	}[];
	/**
	 * @type array
	 */
	labels: {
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
		 * @description Уникальное название метки
		 * @type string
		 */
		title: string;
		/**
		 * @description Цвет метки в формате HEX
		 * @type string
		 */
		color: string;
		/**
		 * @description Системная метка?
		 * @type boolean
		 */
		readonly isSystem: boolean;
	}[];
	/**
	 * @description Общее количество пунктов
	 * @type number
	 */
	totalToDoPoints: number;
	/**
	 * @description Общее количество пунктов
	 * @type number
	 */
	doneToDoPoints: number;
	/**
	 * @description Количество комментариев
	 * @type number
	 */
	commentsCount: number;
	/**
	 * @description Количество вложений
	 * @type number
	 */
	attachmentsCount: number;
	dueDate?: (Date | Date | number | Date) | null;
	/**
	 * @description Дата первого перехода задачи из Open в InProgress
	 */
	startedAt?: Date | Date | number | Date;
	/**
	 * @description Дата первого перехода задачи из InProgress в Done
	 */
	doneAt?: Date | Date | number | Date;
	reviewedAt?: Date | Date | number | Date;
	/**
	 * @description Дата каждого перехода задачи на более ранний статус (откат)
	 */
	rejectedAt?: Date | Date | number | Date;
	/**
	 * @description Дата первого перехода задачи в статус Completed
	 */
	completedAt?: Date | Date | number | Date;
	/**
	 * @description Последняя причина отклонения из событий, где произошел откат статуса
	 * @type string | undefined
	 */
	rejectReason?: string;
	/**
	 * @description Общее количество откатов на более ранние статусы
	 * @type number
	 */
	rejectCount: number;
	ownerId?: number | null;
	owner?: UserEntity | null;
	/**
	 * @description Указывает, заархивирована ли задача
	 * @type boolean
	 */
	isArchived: boolean;
}[];

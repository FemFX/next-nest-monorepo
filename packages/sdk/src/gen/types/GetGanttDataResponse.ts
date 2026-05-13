import type { ProjectWorkStatus } from './ProjectWorkStatus';

export type GetGanttDataResponse = {
	deadline?: (Date | Date | number | Date) | null;
	realDeadline?: (Date | Date | number | Date) | null;
	/**
	 * @description Список связей в диаграмме Ганта
	 * @type array
	 */
	links: {
		/**
		 * @description Идентификатор связи
		 * @type string
		 */
		id: string;
		/**
		 * @description Источник связи в формате \"work-{id}\"
		 * @type string
		 */
		source: string;
		/**
		 * @description Цель связи в формате \"work-{id}\"
		 * @type string
		 */
		target: string;
		/**
		 * @description Тип связи, например \"finish_to_start\" обозначается как \"0\"
		 * @type string
		 */
		type: string;
		/**
		 * @description Указывает, можно ли редактировать связь
		 * @type boolean
		 */
		editable: boolean;
	}[];
	/**
	 * @description Список задач в диаграмме Ганта
	 * @type array
	 */
	tasks: {
		/**
		 * @description Уникальный идентификатор задачи в формате \"type-id\"
		 * @type string
		 */
		id: string;
		/**
		 * @description Название задачи
		 * @type string
		 */
		title: string;
		startDate?: (Date | Date | number | Date) | null;
		endDate?: (Date | Date | number | Date) | null;
		/**
		 * @description Плановая дата начала задачи
		 * @type unknown, date-time
		 */
		planStartDate: Date | Date | number | Date;
		/**
		 * @description Плановая дата завершения задачи
		 * @type unknown, date-time
		 */
		planEndDate: Date | Date | number | Date;
		/**
		 * @description Порядок задачи
		 * @type number
		 */
		order: number;
		/**
		 * @description Открыта ли задача
		 * @type boolean | undefined
		 */
		open?: boolean;
		/**
		 * @description Задача только для чтения
		 * @type boolean | undefined
		 */
		readonly?: boolean;
		/**
		 * @description Идентификатор родительского этапа в формате \"stage-id\"
		 * @type string | undefined
		 */
		parent?: string;
		/**
		 * @type string | undefined
		 */
		status?: ProjectWorkStatus;
		/**
		 * @type boolean
		 */
		isOverhead: boolean;
	}[];
};

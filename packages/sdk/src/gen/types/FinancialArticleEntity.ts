import type { TransactionCategory } from './TransactionCategory';
import type { TransactionKind } from './TransactionKind';
import type { TransactionType } from './TransactionType';

/**
 * @description Финансовая статья
 */
export type FinancialArticleEntity = {
	/**
	 * @description Уникальный идентификатор
	 * @type integer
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
	 * @description Флаг архивирования
	 * @type boolean
	 */
	isArchived: boolean;
	/**
	 * @type string
	 */
	type: TransactionType;
	/**
	 * @type string
	 */
	kind: TransactionKind;
	/**
	 * @type string
	 */
	category: TransactionCategory;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Описание
	 * @type string
	 */
	description?: string | null;
	/**
	 * @description Порядок сортировки
	 * @type number
	 */
	order: number;
	/**
	 * @description Id родителя
	 * @type integer
	 */
	parentId?: number | null;
};

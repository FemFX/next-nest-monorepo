import type { TransactionCategory } from './TransactionCategory';
import type { TransactionKind } from './TransactionKind';
import type { TransactionType } from './TransactionType';

/**
 * @description Схема для обновления финансовой статьи
 */
export type UpdateFinancialArticleDto = {
	/**
	 * @type string | undefined
	 */
	type?: TransactionType;
	/**
	 * @type string | undefined
	 */
	kind?: TransactionKind;
	/**
	 * @type string | undefined
	 */
	category?: TransactionCategory;
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Описание
	 * @type string
	 */
	description?: string | null;
	/**
	 * @description Флаг архивирования
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};

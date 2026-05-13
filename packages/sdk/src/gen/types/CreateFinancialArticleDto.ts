import type { TransactionCategory } from './TransactionCategory';
import type { TransactionKind } from './TransactionKind';
import type { TransactionType } from './TransactionType';

/**
 * @description Схема для создания финансовой статьи
 */
export type CreateFinancialArticleDto = {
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
};

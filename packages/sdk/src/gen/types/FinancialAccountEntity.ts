import type { FinancialAccountType } from './FinancialAccountType';

/**
 * @description Финансовый счет
 */
export type FinancialAccountEntity = {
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
	 * @type string
	 */
	type: FinancialAccountType;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Корр. счет
	 * @type string
	 */
	correspondentAccount?: string | null;
	/**
	 * @description Номер счета
	 * @type string
	 */
	number?: string | null;
	/**
	 * @description БИК
	 * @type string
	 */
	bankCode?: string | null;
	/**
	 * @description Название банка
	 * @type string
	 */
	bankName: string | null;
	/**
	 * @description Начальный баланс
	 * @type number
	 */
	initialBalance: number;
	/**
	 * @description Текущий баланс
	 * @type number
	 */
	currentBalance: number;
};

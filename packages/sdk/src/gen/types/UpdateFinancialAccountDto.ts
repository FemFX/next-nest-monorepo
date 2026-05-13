import type { FinancialAccountType } from './FinancialAccountType';

/**
 * @description Схема для обновления финансового счета
 */
export type UpdateFinancialAccountDto = {
	/**
	 * @type string | undefined
	 */
	type?: FinancialAccountType;
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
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
	bankName?: string | null;
	/**
	 * @description Начальный баланс
	 * @type number | undefined
	 */
	initialBalance?: number;
};

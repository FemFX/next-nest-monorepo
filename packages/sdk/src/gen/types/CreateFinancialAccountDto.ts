import type { FinancialAccountType } from './FinancialAccountType';

/**
 * @description Схема для создания финансового счета
 */
export type CreateFinancialAccountDto = {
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
	 * @type number | undefined
	 */
	initialBalance?: number;
};

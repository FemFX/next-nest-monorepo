import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';

export type CreateCounterpartyDto = {
	/**
	 * @type string
	 */
	type: CounterpartyType;
	/**
	 * @description Уникальное название контрагента
	 * @type string
	 */
	title: string;
	/**
	 * @description Категории контрагента
	 * @type array | undefined
	 */
	categories?: CounterpartyCategory[];
	inn?: string | null;
	notes?: string | null;
	fullName?: string | null;
	shortName?: string | null;
	kpp?: string | null;
	ogrn?: string | null;
	okpo?: string | null;
	name?: string | null;
	surname?: string | null;
	patronymic?: string | null;
	passportSeries?: string | null;
	passportNumber?: string | null;
	passportIssueDate?: (Date | Date | number | Date) | null;
	passportIssuedBy?: string | null;
	passportDepartmentCode?: string | null;
	email?: string | null;
	phone?: string | null;
	website?: string | null;
	legalAddress?: string | null;
	postalAddress?: string | null;
	actualAddress?: string | null;
};

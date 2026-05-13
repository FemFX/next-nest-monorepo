import type { ContactType } from './ContactType';
import type { Gender } from './Gender';
import type { MaritalStatus } from './MaritalStatus';
import type { SocialNetwork } from './SocialNetwork';

export type UpdateContactDto = {
	/**
	 * @description Типы
	 * @type array | undefined
	 */
	types?: ContactType[];
	/**
	 * @description Фамилия
	 * @type string | undefined
	 */
	surname?: string;
	/**
	 * @description Имя
	 * @type string | undefined
	 */
	name?: string;
	/**
	 * @description Отчество
	 * @type string | undefined
	 */
	patronymic?: string;
	/**
	 * @description Уточнение
	 * @type string | undefined
	 */
	clarification?: string;
	/**
	 * @type string | undefined
	 */
	gender?: Gender;
	/**
	 * @type string | undefined
	 */
	maritalStatus?: MaritalStatus;
	birthday?: (Date | Date | number | Date) | null;
	email?: string | null;
	phone?: string | null;
	notes?: string | null;
	userId?: number | null;
	/**
	 * @type array | undefined
	 */
	socialNetworks?: {
		/**
		 * @type string
		 */
		platform: SocialNetwork;
		/**
		 * @description Логин
		 * @type string
		 */
		username: string;
	}[];
};

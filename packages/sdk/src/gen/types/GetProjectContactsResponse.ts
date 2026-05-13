import type { ContactType } from './ContactType';
import type { Gender } from './Gender';
import type { MaritalStatus } from './MaritalStatus';
import type { SocialNetwork } from './SocialNetwork';

export type GetProjectContactsResponse = {
	/**
	 * @description Идентификатор проекта
	 * @type number
	 */
	projectId: number;
	/**
	 * @type object
	 */
	contact: {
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
		 * @description Типы
		 * @type array
		 */
		types: ContactType[];
		/**
		 * @description Название
		 * @type string
		 */
		readonly title: string;
		/**
		 * @description Фамилия
		 * @type string
		 */
		surname: string;
		/**
		 * @description Имя
		 * @type string
		 */
		name: string;
		/**
		 * @description Отчество
		 * @type string
		 */
		patronymic: string;
		/**
		 * @description Полное имя
		 * @type string
		 */
		readonly fullName: string;
		/**
		 * @description Инициалы
		 * @type string
		 */
		readonly initials: string;
		/**
		 * @description Уточнение
		 * @type string
		 */
		clarification: string;
		/**
		 * @type string
		 */
		gender: Gender;
		/**
		 * @type string
		 */
		maritalStatus: MaritalStatus;
		birthday: (Date | Date | number | Date) | null;
		email: string | null;
		phone: string | null;
		notes: string | null;
		userId: number | null;
		/**
		 * @description Социальные сети
		 * @type array
		 */
		socialNetworks: {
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
			 * @type string
			 */
			platform: SocialNetwork;
			/**
			 * @description Логин
			 * @type string
			 */
			username: string;
			/**
			 * @description Ссылка
			 * @type string
			 */
			readonly url: string;
			/**
			 * @description Идентификатор контакта
			 * @type number
			 */
			contactId: number;
		}[];
	};
	/**
	 * @description Идентификатор контакта
	 * @type number
	 */
	contactId: number;
	comment: string | null;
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

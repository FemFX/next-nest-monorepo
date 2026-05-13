import type { DocumentTemplateScope } from './DocumentTemplateScope';
import type { Role } from './Role';

export type ConfigurationDocumentTemplateEntity = {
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
	scope: DocumentTemplateScope;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @type object
	 */
	file: {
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
		 * @description Сортировка
		 * @type number
		 */
		order: number;
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		description: string | null;
		/**
		 * @type object
		 */
		object: {
			/**
			 * @description Идентификатор физического файла
			 * @type string
			 */
			id: string;
			/**
			 * @description SHA256 хеш содержимого файла
			 * @type string
			 */
			hash: string;
			size: string | number | number;
			/**
			 * @description Расширение файла
			 * @type string
			 */
			extension: string;
			/**
			 * @description Исходное имя файла из загруженного файла
			 * @type string
			 */
			originalFilename: string;
			/**
			 * @description MIME-тип файла
			 * @type string
			 */
			mimeType: string;
			/**
			 * @description Есть миниатюра файла?
			 * @type boolean
			 */
			hasThumbnail: boolean;
			/**
			 * @description Дата и время загрузки физического файла
			 */
			uploadedAt: string | string | number | Date;
		};
		/**
		 * @description Id папки, в которой хранится файл
		 * @type number
		 */
		folderId: number;
		/**
		 * @type object
		 */
		relations: {
			projectReportId: number | null;
			projectStageId: number | null;
			projectWorkId: number | null;
			projectArchitecturalDocumentationId: number | null;
			agreementScanId: number | null;
			agreementTemplateId: number | null;
			contractScanId: number | null;
			contractTemplateId: number | null;
			architecturalContractScanId: number | null;
			architecturalContractTemplateId: number | null;
			projectMediaFileId: number | null;
		};
		/**
		 * @description Список предыдущих версий файла
		 * @type array
		 */
		previousVersions: {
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
			 * @description Название
			 * @type string
			 */
			title: string;
			description: string | null;
			/**
			 * @type object
			 */
			object: {
				/**
				 * @description Идентификатор физического файла
				 * @type string
				 */
				id: string;
				/**
				 * @description SHA256 хеш содержимого файла
				 * @type string
				 */
				hash: string;
				size: string | number | number;
				/**
				 * @description Расширение файла
				 * @type string
				 */
				extension: string;
				/**
				 * @description Исходное имя файла из загруженного файла
				 * @type string
				 */
				originalFilename: string;
				/**
				 * @description MIME-тип файла
				 * @type string
				 */
				mimeType: string;
				/**
				 * @description Есть миниатюра файла?
				 * @type boolean
				 */
				hasThumbnail: boolean;
				/**
				 * @description Дата и время загрузки физического файла
				 */
				uploadedAt: string | string | number | Date;
			};
			/**
			 * @description Id объекта в хранилище, которым является файл
			 * @type string
			 */
			objectId: string;
			/**
			 * @description Идентификатор файла
			 * @type number
			 */
			fileId: number;
			/**
			 * @description Дата загрузки файла
			 */
			uploadedAt: string | string | number | Date;
		}[];
		/**
		 * @description Флаг, указывающий, является ли файл системным
		 * @type boolean
		 */
		isSystem: boolean;
		/**
		 * @description Дата загрузки файла
		 */
		uploadedAt: string | string | number | Date;
		/**
		 * @description Пользователь
		 * @type object
		 */
		owner: {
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
			 * @description Имя пользователя
			 * @type string
			 */
			displayName: string;
			/**
			 * @type string
			 */
			role: Role;
			/**
			 * @description Электронная почта пользователя
			 * @type string, email
			 */
			email: string;
			/**
			 * @description Номер телефона
			 * @type string
			 */
			phone?: string | null;
			/**
			 * @description Идентификатор аватара пользователя
			 * @type string
			 */
			avatarId?: string | null;
			/**
			 * @description Заблокирован ли пользователь
			 * @default false
			 * @type boolean | undefined
			 */
			isBanned?: boolean;
			/**
			 * @description Временно ограничен ли пользователь
			 * @default false
			 * @type boolean | undefined
			 */
			isRestricted?: boolean;
			/**
			 * @description Идентификатор контакта пользователя
			 * @type number
			 */
			contactId?: number | null;
			/**
			 * @description Дата последней авторизации
			 * @type string, date-time
			 */
			lastSignInAt: Date | null;
		} | null;
	};
};

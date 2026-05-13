import type { UserEntity } from './UserEntity';

export type DeleteFoldersResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	readonly id: number;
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
	 * @description Id родительской папки, в которой находиться текущая папка
	 * @type number
	 */
	parentId: number;
	projectMediaFilesId: number | null;
	/**
	 * @description Разрешенные типы файлов
	 * @type array
	 */
	allowedFileTypes: string[];
	/**
	 * @description Разрешено создание файлов?
	 * @type boolean
	 */
	canCreateFolders: boolean;
	/**
	 * @description Разрешено создание файлов?
	 * @type boolean
	 */
	canCreateFiles: boolean;
	/**
	 * @description Флаг системной папки
	 * @type boolean
	 */
	isSystem: boolean;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	readonly createdAt: Date | Date | number | Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	readonly updatedAt: Date | Date | number | Date;
	/**
	 * @description Папки, находящиеся в этой папке
	 * @type array
	 */
	folders: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		readonly id: number;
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
		 * @description Id родительской папки, в которой находиться текущая папка
		 * @type number
		 */
		parentId: number;
		projectMediaFilesId: number | null;
		/**
		 * @description Разрешенные типы файлов
		 * @type array
		 */
		allowedFileTypes: string[];
		/**
		 * @description Разрешено создание файлов?
		 * @type boolean
		 */
		canCreateFolders: boolean;
		/**
		 * @description Разрешено создание файлов?
		 * @type boolean
		 */
		canCreateFiles: boolean;
		/**
		 * @description Флаг системной папки
		 * @type boolean
		 */
		isSystem: boolean;
		/**
		 * @description Дата создания
		 * @type string, date-time
		 */
		readonly createdAt: Date | Date | number | Date;
		/**
		 * @description Дата последнего обновления
		 * @type string, date-time
		 */
		readonly updatedAt: Date | Date | number | Date;
	}[];
	/**
	 * @description Файлы, находящиеся в этой папке
	 * @type array
	 */
	files: {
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
			size: string | number;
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
			 * @type unknown, date-time
			 */
			uploadedAt: Date | Date | number | Date;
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
				size: string | number;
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
				 * @type unknown, date-time
				 */
				uploadedAt: Date | Date | number | Date;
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
			 * @type unknown, date-time
			 */
			uploadedAt: Date | Date | number | Date;
		}[];
		/**
		 * @description Флаг, указывающий, является ли файл системным
		 * @type boolean
		 */
		isSystem: boolean;
		owner: UserEntity | null;
		/**
		 * @description Дата загрузки файла
		 * @type unknown, date-time
		 */
		uploadedAt: Date | Date | number | Date;
	}[];
}[];

import type { StorageItemType } from './StorageItemType';

export type GetStorageItemsResponse = {
	size: string | number;
	/**
	 * @description Уровень вложенности папки
	 * @type number
	 */
	level: number;
	/**
	 * @description Навигационная цепочка папок
	 * @type array
	 */
	breadcrumbs: {
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		readonly folderId: number;
	}[];
	/**
	 * @type array
	 */
	items: {
		/**
		 * @description Идентификатор элемента хранилища
		 * @type number
		 */
		id: number;
		/**
		 * @description Порядок сортировки элемента
		 * @type number
		 */
		order: number;
		/**
		 * @type string
		 */
		type: StorageItemType;
		/**
		 * @description Название элемента хранилища
		 * @type string
		 */
		title: string;
		size: string | number;
		/**
		 * @description Идентификатор папки, в которой хранится элемент
		 * @type number | undefined
		 */
		folderId?: number;
		/**
		 * @type object | undefined
		 */
		object?: {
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
		 * @description Количество вложенных папок
		 * @type number
		 */
		foldersCount: number;
		/**
		 * @description Количество вложенных файлов
		 * @type number
		 */
		filesCount: number;
		/**
		 * @description Общее количество вложенных элементов
		 * @type number
		 */
		itemsCount: number;
		/**
		 * @description Список разрешенных типов файлов
		 * @type array
		 */
		allowedFileTypes: string[];
		/**
		 * @description Флаг, указывающий, разрешено ли создание папок
		 * @type boolean
		 */
		canCreateFolders: boolean;
		/**
		 * @description Флаг, указывающий, разрешено ли создание файлов
		 * @type boolean
		 */
		canCreateFiles: boolean;
		/**
		 * @description Флаг, указывающий, является ли элемент системным
		 * @type boolean
		 */
		isSystem: boolean;
		projectWorkId?: number | null;
		projectStageId?: number | null;
		projectReportId?: number | null;
		/**
		 * @description Дата создания элемента
		 * @type unknown, date-time
		 */
		createdAt: Date | Date | number | Date;
		/**
		 * @description Дата последнего обновления элемента
		 * @type unknown, date-time
		 */
		updatedAt: Date | Date | number | Date;
	}[];
};

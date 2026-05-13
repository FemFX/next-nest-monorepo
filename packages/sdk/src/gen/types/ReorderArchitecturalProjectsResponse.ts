import type { ArchitecturalProjectStatus } from './ArchitecturalProjectStatus';
import type { CompanyLegalEntity } from './CompanyLegalEntity';
import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';
import type { Priority } from './Priority';
import type { UserEntity } from './UserEntity';

export type ReorderArchitecturalProjectsResponse = {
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
	 * @description Обложка
	 */
	cover?: {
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
	} | null;
	/**
	 * @type array
	 */
	labels: {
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
		 * @description Уникальное название метки
		 * @type string
		 */
		title: string;
		/**
		 * @description Цвет метки в формате HEX
		 * @type string
		 */
		color: string;
		/**
		 * @description Системная метка?
		 * @type boolean
		 */
		readonly isSystem: boolean;
	}[];
	/**
	 * @description Id обложки
	 */
	coverId?: string | null;
	/**
	 * @type string
	 */
	priority: Priority;
	/**
	 * @type string
	 */
	status: ArchitecturalProjectStatus;
	/**
	 * @description Название проекта
	 * @type string
	 */
	title: string;
	description?: string | null;
	notes?: string | null;
	/**
	 * @type object | undefined
	 */
	contractScan?: {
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
	};
	/**
	 * @type object | undefined
	 */
	contractTemplate?: {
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
	};
	/**
	 * @description Требования заказчика
	 * @type string
	 */
	requirements: string;
	/**
	 * @description Итоговые характеристики
	 * @type string
	 */
	specification: string;
	deadline?: (Date | Date | number | Date) | null;
	/**
	 * @description Сортировка
	 * @type number
	 */
	order: number;
	/**
	 * @type object
	 */
	folder: {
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
	};
	client?: {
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
		type: CounterpartyType;
		/**
		 * @description Категории контрагента
		 * @type array
		 */
		categories: CounterpartyCategory[];
		/**
		 * @description Уникальное название контрагента
		 * @type string
		 */
		title: string;
		inn: string | null;
		notes: string | null;
		fullName: string | null;
		shortName: string | null;
		kpp: string | null;
		ogrn: string | null;
		okpo: string | null;
		name: string | null;
		surname: string | null;
		patronymic: string | null;
		passportSeries: string | null;
		passportNumber: string | null;
		passportIssueDate: (Date | Date | number | Date) | null;
		passportIssuedBy: string | null;
		passportDepartmentCode: string | null;
		email: string | null;
		phone: string | null;
		website: string | null;
		legalAddress: string | null;
		postalAddress: string | null;
		actualAddress: string | null;
		/**
		 * @description Указывает, заархивирован ли этот контрагент
		 * @type boolean
		 */
		isArchived: boolean;
	} | null;
	clientId?: number | null;
	contractNumber?: string | null;
	contractSignedDate?: (Date | Date | number | Date) | null;
	/**
	 * @description Сумма контракта
	 * @type number
	 */
	contractAmount: number;
	/**
	 * @description Длительность контракта
	 * @type number
	 */
	contractDuration: number;
	contractDeadline?: (Date | Date | number | Date) | null;
	/**
	 * @default false
	 * @type boolean
	 */
	isContractSigned: boolean;
	/**
	 * @description Запись архивирована?
	 * @type boolean
	 */
	isArchived: boolean;
	/**
	 * @type object | undefined
	 */
	company?: CompanyLegalEntity;
	companyId?: number | null;
}[];

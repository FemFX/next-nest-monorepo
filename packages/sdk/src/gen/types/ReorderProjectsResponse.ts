import type { CompanyLegalEntity } from './CompanyLegalEntity';
import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';
import type { Priority } from './Priority';
import type { ProjectStatus } from './ProjectStatus';
import type { UserEntity } from './UserEntity';

export type ReorderProjectsResponse = {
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
	coverId?: string | null;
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
	 * @type string
	 */
	priority: Priority;
	/**
	 * @type string
	 */
	status: ProjectStatus;
	deadline?: (Date | Date | number | Date) | null;
	/**
	 * @description Название проекта
	 * @type string
	 */
	title: string;
	description?: string | null;
	notes?: string | null;
	/**
	 * @description Сортировка
	 * @type number
	 */
	order: number;
	/**
	 * @description Ссылка на Яндекс карты
	 * @type string | undefined
	 */
	yMapsUrl?: string;
	/**
	 * @description Широта
	 * @type number
	 */
	latitude: number;
	/**
	 * @description Долгота
	 * @type number
	 */
	longitude: number;
	/**
	 * @description Адрес
	 * @type string
	 */
	address: string;
	/**
	 * @description Кадастровый номер
	 * @type string
	 */
	cadastralNumber: string;
	/**
	 * @description Расстояние от МКАД
	 * @type number
	 */
	distanceFromMKAD: number;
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
	realDeadline?: (Date | Date | number | Date) | null;
	/**
	 * @description Итоговая длительность
	 * @type number
	 */
	duration: number;
	/**
	 * @description Итоговая сумма
	 * @type number
	 */
	amount: number;
	/**
	 * @description Количество завершенных работ
	 * @type number
	 */
	completedWorksCount: number;
	/**
	 * @description Общее количество работ
	 * @type number
	 */
	totalWorksCount: number;
	/**
	 * @description Прогресс выполнения работ (в процентах)
	 * @type number
	 */
	worksProgress: number;
	/**
	 * @description Количество завершенных задач
	 * @type number
	 */
	completedTasksCount: number;
	/**
	 * @description Общее количество задач
	 * @type number
	 */
	totalTasksCount: number;
	/**
	 * @description Прогресс выполнения задач (в процентах)
	 * @type number
	 */
	tasksProgress: number;
	/**
	 * @description Проект архивирован?
	 * @type boolean
	 */
	isArchived: boolean;
	/**
	 * @type array
	 */
	projectDocumentationFiles: {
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
		title: string;
		/**
		 * @type boolean
		 */
		needBeforeStart: boolean;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		projectId: number;
		/**
		 * @type object | undefined
		 */
		file?: {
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
		 * @description Уникальный идентификатор
		 * @type number | undefined
		 */
		fileId?: number;
	}[];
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
	 * @type boolean
	 */
	isContractSigned: boolean;
	/**
	 * @description Участники проекта
	 * @type array
	 */
	members: {
		/**
		 * @description Идентификатор проекта
		 * @type number
		 */
		projectId: number;
		/**
		 * @type object
		 */
		user: UserEntity;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		userId: number;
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
	/**
	 * @description Идентификатор папки проекта
	 * @type number
	 */
	folderId: number;
	/**
	 * @description Идентификатор папки документов проекта
	 * @type number
	 */
	documentsFolderId: number;
	/**
	 * @description Идентификатор папки фотографий проекта
	 * @type number
	 */
	mediaFilesFolderId: number;
	/**
	 * @description Идентификатор для проектной документации проекта
	 * @type number
	 */
	architecturalDocumentsFolderId: number;
	/**
	 * @type object | undefined
	 */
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
	};
	/**
	 * @type object | undefined
	 */
	company?: CompanyLegalEntity;
}[];

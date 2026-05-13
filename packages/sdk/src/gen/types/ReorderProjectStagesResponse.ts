import type { AttachmentableEntity } from './AttachmentableEntity';
import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';
import type { ProjectIssueType } from './ProjectIssueType';
import type { ProjectWorkStatus } from './ProjectWorkStatus';
import type { ResourceType } from './ResourceType';
import type { UnitMeasureEntity } from './UnitMeasureEntity';
import type { UserEntity } from './UserEntity';

export type ReorderProjectStagesResponse = {
	/**
	 * @description Идентификатор этапа проекта
	 * @type number
	 */
	id: number;
	/**
	 * @description Название этапа проекта
	 * @type string
	 */
	title: string;
	description?: string | null;
	startedAt?: (Date | Date | number | Date) | null;
	factStartedAt?: (Date | Date | number | Date) | null;
	completedAt?: (Date | Date | number | Date) | null;
	factCompletedAt?: (Date | Date | number | Date) | null;
	/**
	 * @description Идентификатор проекта
	 * @type number
	 */
	projectId: number;
	/**
	 * @description Идентификатор этапа в справочнике
	 * @type number
	 */
	stageId: number;
	/**
	 * @description Плановая сумма
	 * @type number
	 */
	amount: number;
	/**
	 * @description Фактическая сумма
	 * @type number
	 */
	actualAmount: number;
	/**
	 * @description Заказанная сумма
	 * @type number
	 */
	orderedAmount: number;
	/**
	 * @description Список работ в рамках этапа
	 * @type array
	 */
	works: {
		/**
		 * @description Идентификатор работы
		 * @type number
		 */
		id: number;
		/**
		 * @description Порядок работы
		 * @type number
		 */
		order: number;
		/**
		 * @description Название работы
		 * @type string
		 */
		title: string;
		comment?: string | null;
		/**
		 * @description Плановый объем работы
		 * @type number
		 */
		planVolume: number;
		/**
		 * @description Фактический объем работы
		 * @type number
		 */
		actualVolume: number;
		/**
		 * @description Плановая сумма
		 * @type number
		 */
		planAmount: number;
		/**
		 * @description Плановая сумма
		 * @type number
		 */
		planResourcesAmount: number;
		/**
		 * @description Фактическая сумма
		 * @type number
		 */
		actualAmount: number;
		/**
		 * @description Фактическая сумма ресурсов
		 * @type number
		 */
		actualResourcesAmount: number;
		/**
		 * @description Заказанная сумма
		 * @type number
		 */
		orderedAmount: number;
		/**
		 * @type number
		 */
		actualPrice: number;
		/**
		 * @type number
		 */
		planWorkPrice: number;
		/**
		 * @type number
		 */
		planMaterialPrice: number;
		/**
		 * @type number
		 */
		planOtherExpenses: number;
		/**
		 * @type number
		 */
		actualWorkPrice: number;
		/**
		 * @type number
		 */
		actualMaterialPrice: number;
		/**
		 * @type number
		 */
		actualOtherExpenses: number;
		/**
		 * @description Плановая стоимость единицы работы
		 * @type number
		 */
		planUnitPrice: number;
		/**
		 * @description Фактическая стоимость единицы работы
		 * @type number
		 */
		actualUnitPrice: number;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		unitMeasureId: number;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		referencesUnitMeasureId: number;
		/**
		 * @description Разница в стоимости единицы работы по сравнению со справочником
		 * @type number
		 */
		planUnitPriceDifference: number;
		/**
		 * @description Разница в стоимости единицы работы по сравнению со справочником
		 * @type number
		 */
		actualUnitPriceDifference: number;
		/**
		 * @description Идентификатор этапа, в рамках которого выполняется работа
		 * @type number
		 */
		stageId: number;
		/**
		 * @description Название этапа, в рамках которого выполняется работа
		 * @type string
		 */
		stageTitle: string;
		/**
		 * @description Идентификатор работы в справочнике
		 * @type number
		 */
		workId: number;
		/**
		 * @description Плановая дата начала работы
		 * @type unknown, date-time
		 */
		startedAt: Date | Date | number | Date;
		factStartedAt?: (Date | Date | number | Date) | null;
		/**
		 * @description Плановая дата завершения работы
		 * @type unknown, date-time
		 */
		completedAt: Date | Date | number | Date;
		factCompletedAt?: (Date | Date | number | Date) | null;
		/**
		 * @description Список идентификаторов зависимостей
		 * @type array
		 */
		dependencies: number[];
		/**
		 * @description Субподрядчики, участвующие в выполнении работы
		 * @type array
		 */
		subcontractors: {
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
		}[];
		/**
		 * @type string
		 */
		status: ProjectWorkStatus;
		/**
		 * @description Список ресурсов, задействованных в работе
		 * @type array
		 */
		resources: {
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			id: number;
			/**
			 * @type string
			 */
			type: ResourceType;
			/**
			 * @description Название
			 * @type string
			 */
			title: string;
			comment?: string | null;
			/**
			 * @description Плановый объем ресурса
			 * @type number
			 */
			planVolume: number;
			/**
			 * @description Фактический объем ресурса
			 * @type number
			 */
			actualVolume: number;
			/**
			 * @description Заказанный объем ресурса
			 * @type number
			 */
			orderedVolume: number;
			/**
			 * @description Доставленный объем ресурса
			 * @type number
			 */
			deliveredVolume: number;
			/**
			 * @type array
			 */
			orderIds: number[];
			/**
			 * @description Стоимость единицы ресурса
			 * @type number
			 */
			planUnitPrice: number;
			/**
			 * @description Отличие стоимости от справочника
			 * @type number
			 */
			planUnitPriceDifference: number;
			/**
			 * @description Стоимость единицы ресурса
			 * @type number
			 */
			actualUnitPrice: number;
			/**
			 * @description Отличие стоимости от справочника
			 * @type number
			 */
			actualUnitPriceDifference: number;
			/**
			 * @description Плановая сумма
			 * @type number
			 */
			planAmount: number;
			/**
			 * @description Фактическая сумма
			 * @type number
			 */
			actualAmount: number;
			/**
			 * @description Заказанная сумма
			 * @type number
			 */
			orderedAmount: number;
			/**
			 * @type number
			 */
			actualPrice: number;
			/**
			 * @description Дата, к которой требуется ресурс
			 */
			neededAt: Date | Date | number | Date;
			/**
			 * @default false
			 * @type boolean
			 */
			isOverhead: boolean;
			/**
			 * @default false
			 * @type boolean
			 */
			isCanceled: boolean;
			supplier: {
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
			/**
			 * @type object
			 */
			unitMeasure: UnitMeasureEntity;
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			unitMeasureId: number;
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			workId: number;
			/**
			 * @type string
			 */
			workTitle: string;
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			projectId: number;
			/**
			 * @type string
			 */
			projectTitle: string;
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			resourceId: number;
		}[];
		/**
		 * @type object
		 */
		unitMeasure: UnitMeasureEntity;
		/**
		 * @description Список чек-листов, связанных с работой
		 * @type array
		 */
		checklistItems: {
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
			/**
			 * @description Выполнено?
			 * @type boolean
			 */
			isChecked: boolean;
			/**
			 * @description Идентификатор работы проекта
			 * @type number
			 */
			workId: number;
			/**
			 * @description Порядок сортировки
			 * @type number
			 */
			order: number;
		}[];
		/**
		 * @description Медиа, связанные с работой
		 * @type array
		 */
		mediaFiles: {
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
			workId?: number | null;
			stageId?: number | null;
			reportId?: number | null;
			/**
			 * @type string | undefined
			 */
			workTitle?: string;
			/**
			 * @type string | undefined
			 */
			stageTitle?: string;
			/**
			 * @type string | undefined
			 */
			reportTitle?: string;
			startedAt?: (Date | Date | number | Date) | null;
			completedAt?: (Date | Date | number | Date) | null;
		}[];
		/**
		 * @description Проблемы, связанные с работой
		 * @type array
		 */
		issues: {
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
			type: ProjectIssueType;
			/**
			 * @description Название
			 * @type string
			 */
			title: string;
			description: string | null;
			resolvedAt: (Date | Date | number | Date) | null;
			revealedAt: (Date | Date | number | Date) | null;
			dueDate: Date | Date | number | Date;
			/**
			 * @type array
			 */
			attachments: {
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
				ownerId?: number | null;
				/**
				 * @type string | undefined
				 */
				entityType?: AttachmentableEntity;
				/**
				 * @description Уникальный идентификатор
				 * @type number | undefined
				 */
				entityId?: number;
			}[];
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			projectWorkId: number;
			/**
			 * @type string
			 */
			projectWorkTitle: string;
		}[];
		/**
		 * @type array
		 */
		workActIds: number[];
		/**
		 * @default false
		 * @type boolean
		 */
		isOverhead: boolean;
		/**
		 * @default false
		 * @type boolean
		 */
		isCanceled: boolean;
	}[];
	/**
	 * @description Список чек-листов этапа
	 * @type array
	 */
	checklistItems: {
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
		/**
		 * @description Выполнено?
		 * @type boolean
		 */
		isChecked: boolean;
		/**
		 * @description Идентификатор этапа проекта
		 * @type number
		 */
		stageId: number;
		/**
		 * @description Порядок сортировки
		 * @type number
		 */
		order: number;
	}[];
	/**
	 * @description Медиа, связанные с работой
	 * @type array
	 */
	mediaFiles: {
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
		workId?: number | null;
		stageId?: number | null;
		reportId?: number | null;
		/**
		 * @type string | undefined
		 */
		workTitle?: string;
		/**
		 * @type string | undefined
		 */
		stageTitle?: string;
		/**
		 * @type string | undefined
		 */
		reportTitle?: string;
		startedAt?: (Date | Date | number | Date) | null;
		completedAt?: (Date | Date | number | Date) | null;
	}[];
	/**
	 * @default false
	 * @type boolean
	 */
	isOverhead: boolean;
	/**
	 * @default false
	 * @type boolean
	 */
	isCanceled: boolean;
}[];

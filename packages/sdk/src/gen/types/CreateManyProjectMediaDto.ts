export type CreateManyProjectMediaDto = {
	/**
	 * @description Массив файлов
	 * @type array
	 */
	data: {
		/**
		 * @description Сортировка
		 * @type number | undefined
		 */
		order?: number;
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		description?: string | null;
		/**
		 * @description Id папки, в которой хранится файл
		 * @type number | undefined
		 */
		folderId?: number;
		/**
		 * @description Id объекта в хранилище, которым является файл
		 * @type string
		 */
		objectId: string;
		/**
		 * @description Id скана контракта
		 * @type number | undefined
		 */
		contractScanId?: number;
		/**
		 * @description Id скана соглашения
		 * @type number | undefined
		 */
		agreementScanId?: number;
		/**
		 * @description Id скана контракта
		 * @type number | undefined
		 */
		architecturalContractScanId?: number;
		/**
		 * @description Id скана соглашения
		 * @type number | undefined
		 */
		architecturalAgreementScanId?: number;
		/**
		 * @description Id проектной документацией проекта
		 * @type number | undefined
		 */
		projectDocumentationId?: number;
		/**
		 * @description Уникальный идентификатор
		 * @type number | undefined
		 */
		stageId?: number;
		/**
		 * @description Уникальный идентификатор
		 * @type number | undefined
		 */
		workId?: number;
		/**
		 * @description Уникальный идентификатор
		 * @type number | undefined
		 */
		reportId?: number;
	}[];
};

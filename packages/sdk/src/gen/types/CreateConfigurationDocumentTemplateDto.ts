import type { DocumentTemplateScope } from './DocumentTemplateScope';

export type CreateConfigurationDocumentTemplateDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @type string
	 */
	scope: DocumentTemplateScope;
	/**
	 * @type object
	 */
	file: {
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
		 * @description Идентификатор проектной документацией проекта
		 * @type integer | undefined
		 */
		projectDocumentationId?: number;
	};
};

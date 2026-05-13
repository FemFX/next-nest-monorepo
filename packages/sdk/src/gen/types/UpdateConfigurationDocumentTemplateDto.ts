import type { DocumentTemplateScope } from './DocumentTemplateScope';

export type UpdateConfigurationDocumentTemplateDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @type string | undefined
	 */
	scope?: DocumentTemplateScope;
	/**
	 * @description Флаг архивирования
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};

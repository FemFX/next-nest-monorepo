import type { ConfigurationDocumentTemplateEntity } from '../ConfigurationDocumentTemplateEntity';

export type GetConfigurationDocumentTemplatePathParams = {
	/**
	 * @description Уникальный идентификатор шаблона документа
	 * @type number
	 */
	id: number;
};
export type GetConfigurationDocumentTemplate200 =
	ConfigurationDocumentTemplateEntity;
export type GetConfigurationDocumentTemplateQueryResponse =
	ConfigurationDocumentTemplateEntity;
export type GetConfigurationDocumentTemplateQuery = {
	Response: GetConfigurationDocumentTemplateQueryResponse;
	PathParams: GetConfigurationDocumentTemplatePathParams;
};

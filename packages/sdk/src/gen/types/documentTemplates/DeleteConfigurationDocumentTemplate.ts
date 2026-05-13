import type { ConfigurationDocumentTemplateEntity } from '../ConfigurationDocumentTemplateEntity';

export type DeleteConfigurationDocumentTemplatePathParams = {
	/**
	 * @description Уникальный идентификатор шаблона документа
	 * @type number
	 */
	id: number;
};
export type DeleteConfigurationDocumentTemplate200 =
	ConfigurationDocumentTemplateEntity;
export type DeleteConfigurationDocumentTemplateMutationResponse =
	ConfigurationDocumentTemplateEntity;
export type DeleteConfigurationDocumentTemplateMutation = {
	Response: DeleteConfigurationDocumentTemplateMutationResponse;
	PathParams: DeleteConfigurationDocumentTemplatePathParams;
};

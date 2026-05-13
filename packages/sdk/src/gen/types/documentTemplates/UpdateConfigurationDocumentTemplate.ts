import type { ConfigurationDocumentTemplateEntity } from '../ConfigurationDocumentTemplateEntity';
import type { UpdateConfigurationDocumentTemplateDto } from '../UpdateConfigurationDocumentTemplateDto';

export type UpdateConfigurationDocumentTemplatePathParams = {
	/**
	 * @description Уникальный идентификатор шаблона документа
	 * @type number
	 */
	id: number;
};
export type UpdateConfigurationDocumentTemplate200 =
	ConfigurationDocumentTemplateEntity;
export type UpdateConfigurationDocumentTemplateMutationRequest =
	UpdateConfigurationDocumentTemplateDto;
export type UpdateConfigurationDocumentTemplateMutationResponse =
	ConfigurationDocumentTemplateEntity;
export type UpdateConfigurationDocumentTemplateMutation = {
	Response: UpdateConfigurationDocumentTemplateMutationResponse;
	Request: UpdateConfigurationDocumentTemplateMutationRequest;
	PathParams: UpdateConfigurationDocumentTemplatePathParams;
};

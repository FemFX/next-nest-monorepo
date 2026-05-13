import type { ConfigurationDocumentTemplateEntity } from '../ConfigurationDocumentTemplateEntity';
import type { CreateConfigurationDocumentTemplateDto } from '../CreateConfigurationDocumentTemplateDto';

export type CreateConfigurationDocumentTemplate201 =
	ConfigurationDocumentTemplateEntity;
export type CreateConfigurationDocumentTemplateMutationRequest =
	CreateConfigurationDocumentTemplateDto;
export type CreateConfigurationDocumentTemplateMutationResponse =
	ConfigurationDocumentTemplateEntity;
export type CreateConfigurationDocumentTemplateMutation = {
	Response: CreateConfigurationDocumentTemplateMutationResponse;
	Request: CreateConfigurationDocumentTemplateMutationRequest;
};

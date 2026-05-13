import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateConfigurationDocumentTemplateMutationRequest,
	CreateConfigurationDocumentTemplateMutationResponse,
} from '../../../types/documentTemplates/CreateConfigurationDocumentTemplate';

/**
 * @description Создание нового шаблона документа.
 * @summary Создать
 * @link /api/document-templates
 */
export async function createConfigurationDocumentTemplate(
	data: CreateConfigurationDocumentTemplateMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<CreateConfigurationDocumentTemplateMutationResponse>
> {
	const res = await client<
		CreateConfigurationDocumentTemplateMutationResponse,
		CreateConfigurationDocumentTemplateMutationRequest
	>({ method: 'post', url: '/api/document-templates', data, ...options });
	return res;
}

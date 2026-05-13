import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateConfigurationDocumentTemplateMutationRequest,
	UpdateConfigurationDocumentTemplateMutationResponse,
	UpdateConfigurationDocumentTemplatePathParams,
} from '../../../types/documentTemplates/UpdateConfigurationDocumentTemplate';

/**
 * @description Обновление существующего шаблона документа.
 * @summary Обновить
 * @link /api/document-templates/:id
 */
export async function updateConfigurationDocumentTemplate(
	id: UpdateConfigurationDocumentTemplatePathParams['id'],
	data?: UpdateConfigurationDocumentTemplateMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<UpdateConfigurationDocumentTemplateMutationResponse>
> {
	const res = await client<
		UpdateConfigurationDocumentTemplateMutationResponse,
		UpdateConfigurationDocumentTemplateMutationRequest
	>({
		method: 'patch',
		url: `/api/document-templates/${id}`,
		data,
		...options,
	});
	return res;
}

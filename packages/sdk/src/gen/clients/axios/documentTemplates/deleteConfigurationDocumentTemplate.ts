import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteConfigurationDocumentTemplateMutationResponse,
	DeleteConfigurationDocumentTemplatePathParams,
} from '../../../types/documentTemplates/DeleteConfigurationDocumentTemplate';

/**
 * @description Удаление шаблона документа.
 * @summary Удалить
 * @link /api/document-templates/:id
 */
export async function deleteConfigurationDocumentTemplate(
	id: DeleteConfigurationDocumentTemplatePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<DeleteConfigurationDocumentTemplateMutationResponse>
> {
	const res = await client<DeleteConfigurationDocumentTemplateMutationResponse>(
		{ method: 'delete', url: `/api/document-templates/${id}`, ...options },
	);
	return res;
}

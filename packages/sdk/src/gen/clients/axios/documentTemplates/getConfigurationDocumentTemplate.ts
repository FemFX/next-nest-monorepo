import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetConfigurationDocumentTemplatePathParams,
	GetConfigurationDocumentTemplateQueryResponse,
} from '../../../types/documentTemplates/GetConfigurationDocumentTemplate';

/**
 * @description Поиск конкретный шаблон документа по идентификатору.
 * @summary Найти
 * @link /api/document-templates/:id
 */
export async function getConfigurationDocumentTemplate(
	id: GetConfigurationDocumentTemplatePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetConfigurationDocumentTemplateQueryResponse>> {
	const res = await client<GetConfigurationDocumentTemplateQueryResponse>({
		method: 'get',
		url: `/api/document-templates/${id}`,
		...options,
	});
	return res;
}

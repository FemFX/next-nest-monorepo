import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetConfigurationDocumentTemplatesQueryResponse } from '../../../types/documentTemplates/GetConfigurationDocumentTemplates';

/**
 * @description Получение списка шаблонов документов.
 * @summary Список
 * @link /api/document-templates
 */
export async function getConfigurationDocumentTemplates(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetConfigurationDocumentTemplatesQueryResponse>> {
	const res = await client<GetConfigurationDocumentTemplatesQueryResponse>({
		method: 'get',
		url: '/api/document-templates',
		...options,
	});
	return res;
}

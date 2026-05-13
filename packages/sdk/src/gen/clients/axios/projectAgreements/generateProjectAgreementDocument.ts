import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GenerateProjectAgreementDocumentMutationResponse,
	GenerateProjectAgreementDocumentPathParams,
} from '../../../types/projectAgreements/GenerateProjectAgreementDocument';

/**
 * @summary Генерировать
 * @link /api/projects-additional-agreements/:id/documents/generate
 */
export async function generateProjectAgreementDocument(
	id: GenerateProjectAgreementDocumentPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GenerateProjectAgreementDocumentMutationResponse>> {
	const res = await client<GenerateProjectAgreementDocumentMutationResponse>({
		method: 'post',
		url: `/api/projects-additional-agreements/${id}/documents/generate`,
		...options,
	});
	return res;
}

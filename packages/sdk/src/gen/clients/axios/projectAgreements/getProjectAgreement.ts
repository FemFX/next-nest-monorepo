import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectAgreementPathParams,
	GetProjectAgreementQueryResponse,
} from '../../../types/projectAgreements/GetProjectAgreement';

/**
 * @summary Найти
 * @link /api/project-additional-agreements/:id
 */
export async function getProjectAgreement(
	id: GetProjectAgreementPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectAgreementQueryResponse>> {
	const res = await client<GetProjectAgreementQueryResponse>({
		method: 'get',
		url: `/api/project-additional-agreements/${id}`,
		...options,
	});
	return res;
}

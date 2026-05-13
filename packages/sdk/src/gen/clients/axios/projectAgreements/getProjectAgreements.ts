import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectAgreementsPathParams,
	GetProjectAgreementsQueryResponse,
} from '../../../types/projectAgreements/GetProjectAgreements';

/**
 * @summary Список
 * @link /api/projects/:projectId/additional-agreements
 */
export async function getProjectAgreements(
	projectId: GetProjectAgreementsPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectAgreementsQueryResponse>> {
	const res = await client<GetProjectAgreementsQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/additional-agreements`,
		...options,
	});
	return res;
}

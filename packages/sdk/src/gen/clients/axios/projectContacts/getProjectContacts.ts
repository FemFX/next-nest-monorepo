import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectContactsPathParams,
	GetProjectContactsQueryResponse,
} from '../../../types/projectContacts/GetProjectContacts';

/**
 * @summary Список
 * @link /api/projects/:projectId/contacts
 */
export async function getProjectContacts(
	projectId: GetProjectContactsPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectContactsQueryResponse>> {
	const res = await client<GetProjectContactsQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/contacts`,
		...options,
	});
	return res;
}

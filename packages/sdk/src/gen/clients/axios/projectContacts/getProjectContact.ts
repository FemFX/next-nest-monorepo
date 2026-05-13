import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectContactPathParams,
	GetProjectContactQueryResponse,
} from '../../../types/projectContacts/GetProjectContact';

/**
 * @summary Найти
 * @link /api/projects/:projectId/contacts/:contactId
 */
export async function getProjectContact(
	contactId: GetProjectContactPathParams['contactId'],
	projectId: GetProjectContactPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectContactQueryResponse>> {
	const res = await client<GetProjectContactQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/contacts/${contactId}`,
		...options,
	});
	return res;
}

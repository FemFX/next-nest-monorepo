import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectContactMutationResponse,
	DeleteProjectContactPathParams,
} from '../../../types/projectContacts/DeleteProjectContact';

/**
 * @summary Удалить
 * @link /api/projects/:projectId/contacts/:contactId
 */
export async function deleteProjectContact(
	contactId: DeleteProjectContactPathParams['contactId'],
	projectId: DeleteProjectContactPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectContactMutationResponse>> {
	const res = await client<DeleteProjectContactMutationResponse>({
		method: 'delete',
		url: `/api/projects/${projectId}/contacts/${contactId}`,
		...options,
	});
	return res;
}

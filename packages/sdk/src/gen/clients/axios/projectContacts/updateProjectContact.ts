import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectContactMutationRequest,
	UpdateProjectContactMutationResponse,
	UpdateProjectContactPathParams,
} from '../../../types/projectContacts/UpdateProjectContact';

/**
 * @summary Обновить
 * @link /api/projects/:projectId/contacts/:contactId
 */
export async function updateProjectContact(
	contactId: UpdateProjectContactPathParams['contactId'],
	projectId: UpdateProjectContactPathParams['projectId'],
	data?: UpdateProjectContactMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectContactMutationResponse>> {
	const res = await client<
		UpdateProjectContactMutationResponse,
		UpdateProjectContactMutationRequest
	>({
		method: 'patch',
		url: `/api/projects/${projectId}/contacts/${contactId}`,
		data,
		...options,
	});
	return res;
}

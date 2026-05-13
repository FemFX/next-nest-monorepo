import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectContactsMutationRequest,
	CreateProjectContactsMutationResponse,
	CreateProjectContactsPathParams,
} from '../../../types/projectContacts/CreateProjectContacts';

/**
 * @summary Создать
 * @link /api/projects/:projectId/contacts
 */
export async function createProjectContacts(
	projectId: CreateProjectContactsPathParams['projectId'],
	data: CreateProjectContactsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectContactsMutationResponse>> {
	const res = await client<
		CreateProjectContactsMutationResponse,
		CreateProjectContactsMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/contacts`,
		data,
		...options,
	});
	return res;
}

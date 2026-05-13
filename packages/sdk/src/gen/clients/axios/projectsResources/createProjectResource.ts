import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectResourceMutationRequest,
	CreateProjectResourceMutationResponse,
	CreateProjectResourcePathParams,
} from '../../../types/projectsResources/CreateProjectResource';

/**
 * @summary Создать
 * @link /api/project-works/:workId/resources
 */
export async function createProjectResource(
	workId: CreateProjectResourcePathParams['workId'],
	data: CreateProjectResourceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectResourceMutationResponse>> {
	const res = await client<
		CreateProjectResourceMutationResponse,
		CreateProjectResourceMutationRequest
	>({
		method: 'post',
		url: `/api/project-works/${workId}/resources`,
		data,
		...options,
	});
	return res;
}

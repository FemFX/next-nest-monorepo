import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectMutationRequest,
	CreateProjectMutationResponse,
} from '../../../types/projects/CreateProject';

/**
 * @summary Создать
 * @link /api/projects
 */
export async function createProject(
	data: CreateProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectMutationResponse>> {
	const res = await client<
		CreateProjectMutationResponse,
		CreateProjectMutationRequest
	>({ method: 'post', url: '/api/projects', data, ...options });
	return res;
}

import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateArchitecturalProjectMutationRequest,
	CreateArchitecturalProjectMutationResponse,
} from '../../../types/architecturalProjects/CreateArchitecturalProject';

/**
 * @summary Создать
 * @link /api/architectural-projects
 */
export async function createArchitecturalProject(
	data: CreateArchitecturalProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateArchitecturalProjectMutationResponse>> {
	const res = await client<
		CreateArchitecturalProjectMutationResponse,
		CreateArchitecturalProjectMutationRequest
	>({ method: 'post', url: '/api/architectural-projects', data, ...options });
	return res;
}

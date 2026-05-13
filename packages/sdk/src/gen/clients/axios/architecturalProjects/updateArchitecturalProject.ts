import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateArchitecturalProjectMutationRequest,
	UpdateArchitecturalProjectMutationResponse,
	UpdateArchitecturalProjectPathParams,
} from '../../../types/architecturalProjects/UpdateArchitecturalProject';

/**
 * @summary Обновить
 * @link /api/architectural-projects/:id
 */
export async function updateArchitecturalProject(
	id: UpdateArchitecturalProjectPathParams['id'],
	data?: UpdateArchitecturalProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateArchitecturalProjectMutationResponse>> {
	const res = await client<
		UpdateArchitecturalProjectMutationResponse,
		UpdateArchitecturalProjectMutationRequest
	>({
		method: 'patch',
		url: `/api/architectural-projects/${id}`,
		data,
		...options,
	});
	return res;
}

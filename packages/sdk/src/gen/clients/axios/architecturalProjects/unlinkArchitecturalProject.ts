import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UnlinkArchitecturalProjectMutationRequest,
	UnlinkArchitecturalProjectMutationResponse,
	UnlinkArchitecturalProjectPathParams,
} from '../../../types/architecturalProjects/UnlinkArchitecturalProject';

/**
 * @summary Отвязать арх. проект
 * @link /api/architectural-projects/:id/unlink
 */
export async function unlinkArchitecturalProject(
	id: UnlinkArchitecturalProjectPathParams['id'],
	data: UnlinkArchitecturalProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UnlinkArchitecturalProjectMutationResponse>> {
	const res = await client<
		UnlinkArchitecturalProjectMutationResponse,
		UnlinkArchitecturalProjectMutationRequest
	>({
		method: 'patch',
		url: `/api/architectural-projects/${id}/unlink`,
		data,
		...options,
	});
	return res;
}

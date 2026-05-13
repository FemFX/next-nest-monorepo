import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	LinkArchitecturalProjectMutationRequest,
	LinkArchitecturalProjectMutationResponse,
	LinkArchitecturalProjectPathParams,
} from '../../../types/architecturalProjects/LinkArchitecturalProject';

/**
 * @summary Привязать арх. проект
 * @link /api/architectural-projects/:id/link
 */
export async function linkArchitecturalProject(
	id: LinkArchitecturalProjectPathParams['id'],
	data: LinkArchitecturalProjectMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<LinkArchitecturalProjectMutationResponse>> {
	const res = await client<
		LinkArchitecturalProjectMutationResponse,
		LinkArchitecturalProjectMutationRequest
	>({
		method: 'patch',
		url: `/api/architectural-projects/${id}/link`,
		data,
		...options,
	});
	return res;
}

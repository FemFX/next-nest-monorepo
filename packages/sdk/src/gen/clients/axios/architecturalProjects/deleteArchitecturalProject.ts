import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteArchitecturalProjectMutationResponse,
	DeleteArchitecturalProjectPathParams,
} from '../../../types/architecturalProjects/DeleteArchitecturalProject';

/**
 * @summary Удалить
 * @link /api/architectural-projects/:id
 */
export async function deleteArchitecturalProject(
	id: DeleteArchitecturalProjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteArchitecturalProjectMutationResponse>> {
	const res = await client<DeleteArchitecturalProjectMutationResponse>({
		method: 'delete',
		url: `/api/architectural-projects/${id}`,
		...options,
	});
	return res;
}

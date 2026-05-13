import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectStageMutationResponse,
	DeleteProjectStagePathParams,
} from '../../../types/projectsStages/DeleteProjectStage';

/**
 * @summary Удалить
 * @link /api/project-stages/:id
 */
export async function deleteProjectStage(
	id: DeleteProjectStagePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectStageMutationResponse>> {
	const res = await client<DeleteProjectStageMutationResponse>({
		method: 'delete',
		url: `/api/project-stages/${id}`,
		...options,
	});
	return res;
}
